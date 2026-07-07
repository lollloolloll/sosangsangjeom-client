"use client";

import { useRouter } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef, useState, useCallback } from "react";
import clsx from "clsx";

import { searchStore } from "@/entities/search";
import { DetailGroupStoreItem } from "@/entities/map";
import { getStores, GetStoreData } from "@/entities/store";
import {
  getGroupStoresRequests,
  GetGroupStoreData,
} from "@/entities/group-stores";
import { Button } from "@/shared";

const CLUSTER_ZOOM_THRESHOLD = 16;

type StoreDataType = GetStoreData;
type GroupStoreDataType = GetGroupStoreData;

export default function MapPage() {
  const router = useRouter();

  const [map, setMap] = useState<naver.maps.Map | null>(null);
  const [selectedStore, setSelectedStore] = useState<
    StoreDataType | GroupStoreDataType | null
  >(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  const searchTerm = searchStore((s) => s.searchTerm);

  const isGroupStore = (
    store: StoreDataType | GroupStoreDataType
  ): store is GroupStoreDataType => "storeCount" in store;

  const mapRef = useRef<HTMLDivElement>(null);

  // --------------------------------------------------------------------------------
  // Refs
  // --------------------------------------------------------------------------------

  const zoomDebounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const dragDebounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  // 🔥 [핵심] 모든 마커를 Map으로 관리 (ID -> Marker/InfoWindow)
  // 절대 삭제하지 않고 계속 누적합니다.
  const groupMarkersMapRef = useRef<Map<number, naver.maps.Marker>>(new Map());
  const groupInfoWindowsMapRef = useRef<Map<number, naver.maps.InfoWindow>>(
    new Map()
  );

  const storeMarkersMapRef = useRef<Map<number, naver.maps.Marker>>(new Map());
  const storeInfoWindowsMapRef = useRef<Map<number, naver.maps.InfoWindow>>(
    new Map()
  );

  const hoverInfoWindowRef = useRef<naver.maps.InfoWindow | null>(null);
  const polygonRef = useRef<naver.maps.Polygon | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const currentRequestIdRef = useRef(0);

  // --------------------------------------------------------------------------------
  // Helper: Create Markers (누적 로직)
  // --------------------------------------------------------------------------------

  // 그룹 마커 생성
  const createGroupMarker = useCallback(
    (group: GetGroupStoreData, targetMap: naver.maps.Map) => {
      // 이미 존재하면 건너뜀 (절대 중복 생성 X)
      if (groupMarkersMapRef.current.has(group.id)) {
        // 혹시 숨겨져 있었다면 다시 보이게 처리
        const existingMarker = groupMarkersMapRef.current.get(group.id);
        if (existingMarker && !existingMarker.getMap()) {
          existingMarker.setMap(targetMap);
        }
        return;
      }

      const position = new window.naver.maps.LatLng(
        group.markerLatitude,
        group.markerLongitude
      );

      const marker = new window.naver.maps.Marker({
        position,
        map: targetMap,
        icon: {
          content: `
            <div style="
              background-image: url('/icons/cluster.svg');
              background-size: contain;
              background-repeat: no-repeat;
              width: 80px;
              height: 80px;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 30px;
              font-weight: bold;
              color: white;
              padding-right: 4px;
              padding-bottom: 2px;
              cursor: pointer;
            ">
              ${group.storeCount ?? 0}
            </div>`,
          anchor: new window.naver.maps.Point(40, 40),
        },
      });

      // 🔥 CSS 클래스 적용 (인라인 스타일 제거)
      const infoWindow = new window.naver.maps.InfoWindow({
        content: `
          <div class="custom-info-window">
            <img src="/icons/shop.svg" alt="shop" width="16" height="16" />
            <span>${group.name}</span>
          </div>
        `,
        backgroundColor: "transparent",
        borderColor: "transparent",
        borderWidth: 0,
        disableAnchor: true,
        pixelOffset: new window.naver.maps.Point(0, -45),
        zIndex: 100,
      });

      infoWindow.open(targetMap, marker);

      window.naver.maps.Event.addListener(marker, "click", () => {
        setSelectedStore(group);
        if (polygonRef.current) {
          polygonRef.current.setMap(null);
        }

        const targetZoom = Math.max(
          targetMap.getZoom() + 2,
          CLUSTER_ZOOM_THRESHOLD + 1
        );
        targetMap.panTo(position);
        targetMap.setZoom(targetZoom, true);
      });

      groupMarkersMapRef.current.set(group.id, marker);
      groupInfoWindowsMapRef.current.set(group.id, infoWindow);
    },
    []
  );

  // 개별 상점 마커 생성
  const createStoreMarker = useCallback(
    (store: GetStoreData, targetMap: naver.maps.Map) => {
      // 이미 존재하면 맵에 표시만 하고 종료
      if (storeMarkersMapRef.current.has(store.id)) {
        const existingMarker = storeMarkersMapRef.current.get(store.id);
        if (existingMarker && !existingMarker.getMap()) {
          existingMarker.setMap(targetMap);
        }
        return;
      }

      const position = new window.naver.maps.LatLng(
        store.latitude as number,
        store.longitude as number
      );

      const marker = new window.naver.maps.Marker({
        position,
        map: targetMap,
        icon: { url: "/icons/map_store.svg" },
      });

      // 호버용 인포윈도우 로직 (기존 유지 + CSS 적용)
      window.naver.maps.Event.addListener(marker, "mouseover", () => {
        if (!hoverInfoWindowRef.current) return;
        const content = `
          <div class="custom-info-window">
            <img src="/icons/shop.svg" alt="icon" width="16" height="16" />
            <span>${store.name}</span>
          </div>`;
        hoverInfoWindowRef.current.setContent(content);
        hoverInfoWindowRef.current.open(targetMap, marker);
      });

      window.naver.maps.Event.addListener(marker, "mouseout", () => {
        if (hoverInfoWindowRef.current) {
          hoverInfoWindowRef.current.close();
        }
      });

      window.naver.maps.Event.addListener(marker, "click", () => {
        setSelectedStore(store);
      });

      storeMarkersMapRef.current.set(store.id, marker);
      // storeInfoWindowsMapRef는 hover 방식을 쓰므로 굳이 개별 저장 안 해도 됨 (선택사항)
    },
    []
  );

  // --------------------------------------------------------------------------------
  // Helper: Toggle Visibility (Hide/Show)
  // --------------------------------------------------------------------------------

  // 특정 타입의 마커들을 지도에서 숨김 (메모리에서 삭제 X)
  const hideMarkers = useCallback(
    (
      markerMap: React.MutableRefObject<Map<number, naver.maps.Marker>>,
      infoWindowMap?: React.MutableRefObject<Map<number, naver.maps.InfoWindow>>
    ) => {
      markerMap.current.forEach((marker) => marker.setMap(null));
      if (infoWindowMap) {
        infoWindowMap.current.forEach((iw) => iw.close());
      }
    },
    []
  );

  // 특정 타입의 마커들을 지도에 표시
  const showMarkers = useCallback(
    (
      targetMap: naver.maps.Map,
      markerMap: React.MutableRefObject<Map<number, naver.maps.Marker>>,
      infoWindowMap?: React.MutableRefObject<Map<number, naver.maps.InfoWindow>>
    ) => {
      markerMap.current.forEach((marker) => marker.setMap(targetMap));
      if (infoWindowMap) {
        infoWindowMap.current.forEach((iw, id) => {
          const marker = markerMap.current.get(id);
          if (marker) iw.open(targetMap, marker);
        });
      }
    },
    []
  );

  // --------------------------------------------------------------------------------
  // Fetch Logic
  // --------------------------------------------------------------------------------

  const fetchAndDisplayGroupStores = useCallback(
    async (targetMap: naver.maps.Map, requestId: number) => {
      const center = targetMap.getCenter() as naver.maps.LatLng;

      try {
        const res = await getGroupStoresRequests({
          page: 1,
          take: 100, // 최대치 요청
          markerLatitude: center.lat(),
          markerLongitude: center.lng(),
        });

        if (requestId !== currentRequestIdRef.current) return;

        const newGroupData = res.data.filter(
          (group) =>
            group.markerLatitude !== null && group.markerLongitude !== null
        );

        // 누적 로직: 있으면 skip, 없으면 create
        newGroupData.forEach((group) => {
          createGroupMarker(group, targetMap);
        });

        setLoadError(null);
      } catch (error) {
        if (requestId !== currentRequestIdRef.current) return;
        console.error("Failed to load group stores:", error);
      }
    },
    [createGroupMarker]
  );

  const fetchAndDisplayIndividualStores = useCallback(
    async (targetMap: naver.maps.Map, requestId: number) => {
      const center = targetMap.getCenter() as naver.maps.LatLng;

      try {
        const res = await getStores({
          page: 1,
          take: 50, // 개별 상점도 좀 더 많이
          latitude: center.lat(),
          longitude: center.lng(),
        });

        if (requestId !== currentRequestIdRef.current) return;

        const storesWithCoords = res.data.filter(
          (store) => store.latitude !== null && store.longitude !== null
        );

        // 누적 로직
        storesWithCoords.forEach((store) => {
          createStoreMarker(store, targetMap);
        });

        setLoadError(null);
      } catch (error) {
        if (requestId !== currentRequestIdRef.current) return;
        console.error("Store fetch failed:", error);
      }
    },
    [createStoreMarker]
  );

  // --------------------------------------------------------------------------------
  // Update Logic (Called on Drag/Zoom)
  // --------------------------------------------------------------------------------

  const updateMapMarkers = useCallback(
    async (targetMap: naver.maps.Map) => {
      currentRequestIdRef.current += 1;
      const requestId = currentRequestIdRef.current;
      setLoadError(null);

      const zoom = targetMap.getZoom();

      try {
        if (zoom < CLUSTER_ZOOM_THRESHOLD) {
          // [그룹 모드]
          // 1. 개별 상점 마커 숨기기 (삭제 X)
          hideMarkers(storeMarkersMapRef);
          // 2. 기존 그룹 마커 보여주기
          showMarkers(targetMap, groupMarkersMapRef, groupInfoWindowsMapRef);
          // 3. 새 데이터 패치 (누적)
          await fetchAndDisplayGroupStores(targetMap, requestId);
        } else {
          // [개별 상점 모드]
          // 1. 그룹 마커 숨기기 (삭제 X)
          hideMarkers(groupMarkersMapRef, groupInfoWindowsMapRef);
          // 2. 기존 개별 상점 마커 보여주기
          showMarkers(targetMap, storeMarkersMapRef);
          // 3. 새 데이터 패치 (누적)
          await fetchAndDisplayIndividualStores(targetMap, requestId);
        }
      } catch (error) {
        console.error(error);
      }
    },
    [
      fetchAndDisplayGroupStores,
      fetchAndDisplayIndividualStores,
      hideMarkers,
      showMarkers,
    ]
  );

  // --------------------------------------------------------------------------------
  // Effects
  // --------------------------------------------------------------------------------

  // updateMapMarkers가 바뀌어도 useEffect가 재실행되지 않도록 Ref로 관리
  const updateMapMarkersRef = useRef(updateMapMarkers);
  useEffect(() => {
    updateMapMarkersRef.current = updateMapMarkers;
  }, [updateMapMarkers]);

  useEffect(() => {
    const initMap = () => {
      if (map || !mapRef.current || !window.naver) return;

      const saved = sessionStorage.getItem("mapState");
      let center = new window.naver.maps.LatLng(37.5665, 126.978);
      let zoom = 14;

      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Date.now() - parsed.timestamp < 60000) {
            center = new window.naver.maps.LatLng(parsed.lat, parsed.lng);
            zoom = parsed.zoom;
          }
        } catch {}
      }

      const mapInstance = new window.naver.maps.Map(mapRef.current!, {
        center,
        zoom,
        logoControl: true,
        logoControlOptions: { position: window.naver.maps.Position.TOP_RIGHT },
        mapDataControl: true,
        mapDataControlOptions: {
          position: window.naver.maps.Position.TOP_LEFT,
        },
        scaleControl: false,
      });

      // Hover용 공용 InfoWindow 생성
      if (!hoverInfoWindowRef.current) {
        hoverInfoWindowRef.current = new window.naver.maps.InfoWindow({
          content: "",
          backgroundColor: "transparent",
          borderColor: "transparent",
          borderWidth: 0,
          anchorSize: new window.naver.maps.Size(0, 0),
          anchorSkew: false,
          pixelOffset: new window.naver.maps.Point(0, -15),
        });
      }

      // 이벤트 핸들러
      const handleUpdate = () => {
        if (dragDebounceTimerRef.current)
          clearTimeout(dragDebounceTimerRef.current);
        dragDebounceTimerRef.current = setTimeout(() => {
          updateMapMarkersRef.current(mapInstance);
        }, 300);
      };

      const handleZoom = () => {
        if (zoomDebounceTimerRef.current)
          clearTimeout(zoomDebounceTimerRef.current);
        zoomDebounceTimerRef.current = setTimeout(() => {
          updateMapMarkersRef.current(mapInstance);
        }, 300);
      };

      window.naver.maps.Event.addListener(mapInstance, "dragend", handleUpdate);
      window.naver.maps.Event.addListener(
        mapInstance,
        "zoom_changed",
        handleZoom
      );
      window.naver.maps.Event.addListener(mapInstance, "click", () => {
        setSelectedStore(null);
        if (hoverInfoWindowRef.current) hoverInfoWindowRef.current.close();
        if (polygonRef.current) polygonRef.current.setMap(null);
      });

      setMap(mapInstance);
      // 초기 로드
      updateMapMarkersRef.current(mapInstance);
    };

    if (window.naver && window.naver.maps) {
      initMap();
    } else {
      const interval = setInterval(() => {
        if (window.naver && window.naver.maps) {
          clearInterval(interval);
          initMap();
        }
      }, 100);
      return () => clearInterval(interval);
    }

    // Cleanup: 컴포넌트 언마운트 시에만 실행 (업데이트 시 실행 X)
    return () => {
      // 필요하다면 여기서만 마커 정리
      if (abortControllerRef.current) abortControllerRef.current.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // 빈 배열로 설정하여 한 번만 실행되게 함

  // 지도 상태 저장
  useEffect(() => {
    if (!map) return;
    const saveMapState = () => {
      const center = map.getCenter() as naver.maps.LatLng;
      sessionStorage.setItem(
        "mapState",
        JSON.stringify({
          lat: center.lat(),
          lng: center.lng(),
          zoom: map.getZoom(),
          timestamp: Date.now(),
        })
      );
    };
    window.addEventListener("beforeunload", saveMapState);
    return () => {
      saveMapState();
      window.removeEventListener("beforeunload", saveMapState);
    };
  }, [map]);

  return (
    <div className="w-full relative h-[100dvh]">
      <div
        ref={mapRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "100%",
        }}
      />
      <Script
        src={`https://openapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID}`}
        strategy="afterInteractive"
      />

      {loadError && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-40 bg-red-50 px-4 py-2 rounded-lg shadow-lg border border-red-200 max-w-xs">
          <p className="text-sm text-red-600">{loadError}</p>
          <button
            onClick={() => map && updateMapMarkersRef.current(map)}
            className="mt-2 text-xs text-red-700 underline"
          >
            Retry
          </button>
        </div>
      )}

      {selectedStore && (
        <div
          className={clsx(
            "absolute left-1/2 -translate-x-1/2 z-30 transition-all duration-300 ease-in-out",
            "bottom-[14rem]"
          )}
        >
          <Button
            variant="primary"
            size="md"
            isRounded
            onClick={() => setSelectedStore(null)}
          >
            Close
          </Button>
        </div>
      )}

      <div
        className={clsx(
          "absolute bottom-0 left-0 right-0 z-20 p-4 transition-transform duration-300 ease-in-out",
          selectedStore ? "translate-y-0" : "translate-y-full",
          "pb-[5rem]"
        )}
      >
        {selectedStore && (
          <DetailGroupStoreItem
            thumbnailUrl={
              selectedStore.thumbnail || "https://placehold.co/60x60/png"
            }
            title={selectedStore.name}
            region={selectedStore.address}
            storeGroupCount={
              isGroupStore(selectedStore) ? selectedStore.storeCount ?? 0 : 0
            }
            collaboCount={0}
            onClick={() => {
              if ("storeCount" in selectedStore) {
                router.push(`/group-stores/${selectedStore.id}`);
              } else {
                router.push(`/store/${selectedStore.id}`);
              }
            }}
          />
        )}
      </div>

      {searchTerm && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-30">
          <Button
            variant="primary"
            size="md"
            isRounded
            onClick={() =>
              router.push(`/map/search/${encodeURIComponent(searchTerm)}`)
            }
            className="!max-w-fit"
          >
            View results
          </Button>
        </div>
      )}
    </div>
  );
}

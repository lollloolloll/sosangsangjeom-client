"use client";

import { useRouter } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef, useState, useCallback } from "react";
import clsx from "clsx";

import { searchStore } from "@/entities/search";
<<<<<<< HEAD
import { DetailGroupStoreItem } from "@/entities/map";
import { getStores, GetStoreData } from "@/entities/store";
import {
  getGroupStoresRequests,
  GetGroupStoreData,
} from "@/entities/group-stores";
=======
import { SearchHereButton, DetailGroupStoreItem } from "@/entities/map";
import { getStores, GetStoreData } from "@/entities/store";
>>>>>>> dc755880ee325fe64a97b7a98cb2c18a649a3690
import { Button } from "@/shared";

const CLUSTER_ZOOM_THRESHOLD = 16;

<<<<<<< HEAD
type StoreDataType = GetStoreData;
type GroupStoreDataType = GetGroupStoreData;
=======
// Mock data for group stores
const MOCK_GROUP_STORES = [
  {
    id: 1,
    name: "도봉산 옛길 골목형 상점가",
    storeCount: 15,
    latitude: 37.6861614,
    longitude: 127.0439926,
    address: "서울시 도봉구",
    thumbnailUrl: "https://placehold.co/60x60/png",
    storeGroupCount: 5,
    collaboCount: 3,
  },
  {
    id: 2,
    name: "강남역 지하상가",
    storeCount: 50,
    latitude: 37.4979,
    longitude: 127.0276,
    address: "서울시 강남구",
    thumbnailUrl: "https://placehold.co/60x60/png",
    storeGroupCount: 10,
    collaboCount: 8,
  },
  {
    id: 3,
    name: "홍대 걷고싶은거리",
    storeCount: 30,
    latitude: 37.5569,
    longitude: 126.9239,
    address: "서울시 마포구",
    thumbnailUrl: "https://placehold.co/60x60/png",
    storeGroupCount: 7,
    collaboCount: 1,
  },
];

type StoreDataType = GetStoreData;

interface GroupStoreDataType {
  id: number;
  name: string;
  storeCount: number;
  latitude: number;
  longitude: number;
  address: string;
  thumbnailUrl: string;
  storeGroupCount: number;
  collaboCount: number;
}
>>>>>>> dc755880ee325fe64a97b7a98cb2c18a649a3690

export default function MapPage() {
  const router = useRouter();

  const [map, setMap] = useState<naver.maps.Map | null>(null);
<<<<<<< HEAD
  const [selectedStore, setSelectedStore] = useState<
    StoreDataType | GroupStoreDataType | null
  >(null);
=======
  const [isMapMoved, setIsMapMoved] = useState(false);
  const [selectedStore, setSelectedStore] = useState<
    StoreDataType | GroupStoreDataType | null
  >(null);
  const [isLoading, setIsLoading] = useState(false);
>>>>>>> dc755880ee325fe64a97b7a98cb2c18a649a3690
  const [loadError, setLoadError] = useState<string | null>(null);

  const searchTerm = searchStore((s) => s.searchTerm);

<<<<<<< HEAD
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
=======
  const mapRef = useRef<HTMLDivElement>(null);
  const storeMarkersRef = useRef<naver.maps.Marker[]>([]);
  const infoWindowRef = useRef<naver.maps.InfoWindow | null>(null);
  const zoomDebounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const dragDebounceTimerRef = useRef<NodeJS.Timeout | null>(null);
>>>>>>> dc755880ee325fe64a97b7a98cb2c18a649a3690
  const polygonRef = useRef<naver.maps.Polygon | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const currentRequestIdRef = useRef(0);

<<<<<<< HEAD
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
=======
  const clearMarkers = useCallback(() => {
    storeMarkersRef.current.forEach((marker) => marker.setMap(null));
    storeMarkersRef.current = [];
  }, []);

  const fetchAndDisplayGroupStores = useCallback(
    (targetMap: naver.maps.Map, requestId: number) => {
      if (!infoWindowRef.current) {
        infoWindowRef.current = new window.naver.maps.InfoWindow({
>>>>>>> dc755880ee325fe64a97b7a98cb2c18a649a3690
          content: "",
          backgroundColor: "transparent",
          borderColor: "transparent",
          borderWidth: 0,
          anchorSize: new window.naver.maps.Size(0, 0),
          anchorSkew: false,
          pixelOffset: new window.naver.maps.Point(0, -15),
        });
      }
<<<<<<< HEAD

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
=======
      const infoWindow = infoWindowRef.current;

      // 요청 무효화 확인
      if (requestId !== currentRequestIdRef.current) {
        return;
      }

      const newMarkers = MOCK_GROUP_STORES.map((group) => {
        const position = new window.naver.maps.LatLng(
          group.latitude,
          group.longitude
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
              ">
                ${group.storeCount}
              </div>`,
            anchor: new window.naver.maps.Point(40, 40),
          },
        });

        window.naver.maps.Event.addListener(marker, "click", () => {
          setSelectedStore(group);
          if (polygonRef.current) {
            polygonRef.current.setMap(null);
          }

          if (group.name === "도봉산 옛길 골목형 상점가") {
            const polygonPath = [
              new window.naver.maps.LatLng(37.688, 127.042),
              new window.naver.maps.LatLng(37.688, 127.046),
              new window.naver.maps.LatLng(37.684, 127.046),
              new window.naver.maps.LatLng(37.684, 127.042),
            ];

            const newPolygon = new window.naver.maps.Polygon({
              map: targetMap,
              paths: [polygonPath],
              fillColor: "#ff0000",
              fillOpacity: 0.3,
              strokeColor: "#ff0000",
              strokeOpacity: 0.6,
              strokeWeight: 3,
            });

            polygonRef.current = newPolygon;
          }
        });

        window.naver.maps.Event.addListener(marker, "mouseover", () => {
          const content = `<div class="custom-info-window"><img src="/icons/shop.svg" alt="상점 아이콘" width="16" height="16" /><span>${group.name} (${group.storeCount}개)</span></div>`;
          infoWindow.setContent(content);
          infoWindow.open(targetMap, marker);
        });

        window.naver.maps.Event.addListener(marker, "mouseout", () => {
          infoWindow.close();
        });

        return marker;
      });

      // 다시 한번 요청 무효화 확인
      if (requestId !== currentRequestIdRef.current) {
        newMarkers.forEach((marker) => marker.setMap(null));
        return;
      }

      storeMarkersRef.current = newMarkers;
    },
    []
  );

  const fetchAndDisplayIndividualStores = useCallback(
    async (targetMap: naver.maps.Map, requestId: number) => {
      const center = targetMap.getCenter() as naver.maps.LatLng;
      const latitude = center.lat();
      const longitude = center.lng();

      // 이전 요청 취소
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      abortControllerRef.current = new AbortController();

      try {
        const res = await getStores({ page: 1, take: 20, latitude, longitude });

        // 요청 무효화 확인
        if (requestId !== currentRequestIdRef.current) {
          return;
        }

        const storesWithCoords = res.data.filter(
          (store) => store.latitude !== null && store.longitude !== null
        );

        if (!infoWindowRef.current) {
          infoWindowRef.current = new window.naver.maps.InfoWindow({
            content: "",
            backgroundColor: "transparent",
            borderColor: "transparent",
            borderWidth: 0,
            anchorSize: new window.naver.maps.Size(0, 0),
            anchorSkew: false,
            pixelOffset: new window.naver.maps.Point(0, -15),
          });
        }

        const infoWindow = infoWindowRef.current;
        const newMarkers = storesWithCoords.map((store) => {
          const position = new window.naver.maps.LatLng(
            store.latitude as number,
            store.longitude as number
          );
          const marker = new window.naver.maps.Marker({
            position,
            map: targetMap,
            icon: { url: "/icons/map_store.svg" },
          });

          window.naver.maps.Event.addListener(marker, "mouseover", () => {
            const content = `<div class="custom-info-window"><img src="/icons/shop.svg" alt="상점 아이콘" width="16" height="16" /><span>${store.name}</span></div>`;
            infoWindow.setContent(content);
            infoWindow.open(targetMap, marker);
          });

          window.naver.maps.Event.addListener(marker, "mouseout", () => {
            infoWindow.close();
          });

          window.naver.maps.Event.addListener(marker, "click", () => {
            setSelectedStore(store as StoreDataType);
          });

          return marker;
        });

        // 다시 한번 요청 무효화 확인
        if (requestId !== currentRequestIdRef.current) {
          newMarkers.forEach((marker) => marker.setMap(null));
          return;
        }

        storeMarkersRef.current = newMarkers;
        setLoadError(null);
      } catch (error: unknown) {
        // 요청이 취소된 경우 에러 처리 안함
        if (
          (error instanceof Error && error.name === "AbortError") ||
          requestId !== currentRequestIdRef.current
        ) {
          return;
        }
        console.error("상점 검색 실패:", error);
        setLoadError("상점 정보를 불러오는데 실패했습니다. 다시 시도해주세요.");
      }
    },
    []
  );

  const updateMapMarkers = useCallback(
    async (targetMap: naver.maps.Map) => {
      // 새로운 요청 ID 생성
      currentRequestIdRef.current += 1;
      const requestId = currentRequestIdRef.current;

      setIsLoading(true);
      setLoadError(null);

      const zoom = targetMap.getZoom();

      try {
        // 기존 마커 지우기
        clearMarkers();

        // 새로운 마커 표시
        if (zoom < CLUSTER_ZOOM_THRESHOLD) {
          fetchAndDisplayGroupStores(targetMap, requestId);
        } else {
          await fetchAndDisplayIndividualStores(targetMap, requestId);
        }

        // 요청이 여전히 유효한 경우에만 로딩 상태 업데이트
        if (requestId === currentRequestIdRef.current) {
          setIsLoading(false);
        }
      } catch (error: unknown) {
        console.error("마커 업데이트 실패:", error);
        if (requestId === currentRequestIdRef.current) {
          setIsLoading(false);
        }
      }
    },
    [clearMarkers, fetchAndDisplayGroupStores, fetchAndDisplayIndividualStores]
  );

  // 지도 초기화
  useEffect(() => {
    // 스크립트 로딩 대기
    const initMap = () => {
      // 이미 지도가 생성되었거나, window.naver가 없거나, mapRef가 없으면 실행하지 않음
      if (map || !window.naver || !mapRef.current) return;

      const saved = sessionStorage.getItem("mapState");
      let center = new window.naver.maps.LatLng(37.5665, 126.978);
      let zoom = 14;

      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          const now = Date.now();
          const delta = now - parsed.timestamp;
          if (delta < 1 * 60 * 1000) {
            center = new window.naver.maps.LatLng(parsed.lat, parsed.lng);
            zoom = parsed.zoom;
          } else {
            sessionStorage.removeItem("mapState");
          }
        } catch (_e) {
          void _e; // ESLint: '_e' is defined but never used. 오류 해결
          sessionStorage.removeItem("mapState");
        }
      }

      const mapInstance = new window.naver.maps.Map(mapRef.current, {
        center,
        zoom,
        // 1. 네이버 로고 (삭제 불가, 이동만 가능)
        logoControl: true,
        logoControlOptions: {
          position: window.naver.maps.Position.TOP_RIGHT,
        },

        // 2. 저작권 표시 (@ NAVER Corp) - (삭제 불가, 이동만 가능)
        mapDataControl: true,
        mapDataControlOptions: {
          position: window.naver.maps.Position.TOP_LEFT,
          // 스타일 조정이 필요하면 css로도 가능하지만 API로는 위치만 지정 가능
        },

        // 3. 축척 바 (250m) - (삭제 가능, 이동 가능)
        scaleControl: false, // 아예 없애려면 false, 켜려면 true
        scaleControlOptions: {
          position: window.naver.maps.Position.TOP_RIGHT,
        },
      });

      // 드래그 종료 이벤트에 디바운스 적용
      window.naver.maps.Event.addListener(mapInstance, "dragend", () => {
        setIsMapMoved(true);
        if (dragDebounceTimerRef.current) {
          clearTimeout(dragDebounceTimerRef.current);
        }
        dragDebounceTimerRef.current = setTimeout(() => {
          updateMapMarkers(mapInstance);
        }, 300);
      });

      window.naver.maps.Event.addListener(mapInstance, "zoom_changed", () => {
        if (zoomDebounceTimerRef.current) {
          clearTimeout(zoomDebounceTimerRef.current);
        }
        zoomDebounceTimerRef.current = setTimeout(() => {
          updateMapMarkers(mapInstance);
        }, 300);
      });

      window.naver.maps.Event.addListener(mapInstance, "click", () => {
        setSelectedStore(null);
        if (infoWindowRef.current) {
          infoWindowRef.current.close();
        }
        if (polygonRef.current) {
          polygonRef.current.setMap(null);
        }
      });

      setMap(mapInstance);
      updateMapMarkers(mapInstance);
    };

    // window.naver가 있으면 바로 초기화, 없으면 대기
    if (window.naver && window.naver.maps) {
      initMap();
    } else {
      // 스크립트 로딩 대기 (최대 5초)
      let attempts = 0;
      const checkInterval = setInterval(() => {
        attempts++;
        if (window.naver && window.naver.maps) {
          clearInterval(checkInterval);
          initMap();
        } else if (attempts > 50) {
          // 5초 후에도 로드 안되면 포기
          clearInterval(checkInterval);
          console.error("네이버 지도 스크립트 로딩 실패");
        }
      }, 100);

      return () => clearInterval(checkInterval);
    }

    return () => {
      if (zoomDebounceTimerRef.current) {
        clearTimeout(zoomDebounceTimerRef.current);
      }
      if (dragDebounceTimerRef.current) {
        clearTimeout(dragDebounceTimerRef.current);
      }
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      clearMarkers();
      if (polygonRef.current) {
        polygonRef.current.setMap(null);
        polygonRef.current = null;
      }
      if (infoWindowRef.current) {
        infoWindowRef.current.close();
        infoWindowRef.current = null;
      }
      if (map) {
        map.destroy();
      }
    };
  }, [map, updateMapMarkers, clearMarkers]);
>>>>>>> dc755880ee325fe64a97b7a98cb2c18a649a3690

  // 지도 상태 저장
  useEffect(() => {
    if (!map) return;
<<<<<<< HEAD
    const saveMapState = () => {
      const center = map.getCenter() as naver.maps.LatLng;
=======

    const saveMapState = () => {
      const center = map.getCenter() as naver.maps.LatLng;
      const zoom = map.getZoom();
      const timestamp = Date.now();
>>>>>>> dc755880ee325fe64a97b7a98cb2c18a649a3690
      sessionStorage.setItem(
        "mapState",
        JSON.stringify({
          lat: center.lat(),
          lng: center.lng(),
<<<<<<< HEAD
          zoom: map.getZoom(),
          timestamp: Date.now(),
        })
      );
    };
=======
          zoom,
          timestamp,
        })
      );
    };

>>>>>>> dc755880ee325fe64a97b7a98cb2c18a649a3690
    window.addEventListener("beforeunload", saveMapState);
    return () => {
      saveMapState();
      window.removeEventListener("beforeunload", saveMapState);
    };
  }, [map]);

  return (
    <div className="w-full relative h-[100dvh]">
<<<<<<< HEAD
=======
      {/* 지도 영역 */}
>>>>>>> dc755880ee325fe64a97b7a98cb2c18a649a3690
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
<<<<<<< HEAD
=======

      {/* 네이버 지도 스크립트 */}
>>>>>>> dc755880ee325fe64a97b7a98cb2c18a649a3690
      <Script
        src={`https://openapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID}`}
        strategy="afterInteractive"
      />

<<<<<<< HEAD
=======
      {/* 로딩 인디케이터 */}
      {/* {isLoading && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-40 bg-white px-4 py-2 rounded-full shadow-lg">
          <span className="text-sm text-gray-600">지도 로딩 중...</span>
        </div>
      )} */}

      {/* 에러 메시지 */}
>>>>>>> dc755880ee325fe64a97b7a98cb2c18a649a3690
      {loadError && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-40 bg-red-50 px-4 py-2 rounded-lg shadow-lg border border-red-200 max-w-xs">
          <p className="text-sm text-red-600">{loadError}</p>
          <button
<<<<<<< HEAD
            onClick={() => map && updateMapMarkersRef.current(map)}
            className="mt-2 text-xs text-red-700 underline"
          >
            Retry
=======
            onClick={() => map && updateMapMarkers(map)}
            className="mt-2 text-xs text-red-700 underline"
          >
            다시 시도
>>>>>>> dc755880ee325fe64a97b7a98cb2c18a649a3690
          </button>
        </div>
      )}

<<<<<<< HEAD
=======
      {/* 이 지역 재검색 버튼 */}
      {/* {isMapMoved && (
        <SearchHereButton
          onClick={() => map && updateMapMarkers(map)}
          setIsMapMoved={setIsMapMoved}
        />
      )} */}

      {/* 상세 정보 숨기기 버튼 */}
>>>>>>> dc755880ee325fe64a97b7a98cb2c18a649a3690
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
<<<<<<< HEAD
            Close
=======
            숨기기
>>>>>>> dc755880ee325fe64a97b7a98cb2c18a649a3690
          </Button>
        </div>
      )}

<<<<<<< HEAD
=======
      {/* 상세 정보 카드 */}
>>>>>>> dc755880ee325fe64a97b7a98cb2c18a649a3690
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
<<<<<<< HEAD
              selectedStore.thumbnail || "https://placehold.co/60x60/png"
=======
              (selectedStore as GroupStoreDataType).thumbnailUrl ||
              "https://placehold.co/60x60/png"
>>>>>>> dc755880ee325fe64a97b7a98cb2c18a649a3690
            }
            title={selectedStore.name}
            region={selectedStore.address}
            storeGroupCount={
<<<<<<< HEAD
              isGroupStore(selectedStore) ? selectedStore.storeCount ?? 0 : 0
            }
            collaboCount={0}
=======
              (selectedStore as GroupStoreDataType).storeGroupCount || 0
            }
            collaboCount={
              (selectedStore as GroupStoreDataType).collaboCount || 0
            }
>>>>>>> dc755880ee325fe64a97b7a98cb2c18a649a3690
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

<<<<<<< HEAD
=======
      {/* 검색어가 있을 때 지도 보기 버튼 */}
>>>>>>> dc755880ee325fe64a97b7a98cb2c18a649a3690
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

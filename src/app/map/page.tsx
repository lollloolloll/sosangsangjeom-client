"use client";

import { useRouter } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef, useState, useCallback } from "react";
import clsx from "clsx";

import { searchStore } from "@/entities/search";
import { SearchHereButton, DetailGroupStoreItem } from "@/entities/map";
import { getStores, GetStoreData } from "@/entities/store";
import { Button } from "@/shared";

const CLUSTER_ZOOM_THRESHOLD = 16;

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

export default function MapPage() {
  const router = useRouter();

  const [map, setMap] = useState<naver.maps.Map | null>(null);
  const [isMapMoved, setIsMapMoved] = useState(false);
  const [selectedStore, setSelectedStore] = useState<
    StoreDataType | GroupStoreDataType | null
  >(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const searchTerm = searchStore((s) => s.searchTerm);

  const mapRef = useRef<HTMLDivElement>(null);
  const storeMarkersRef = useRef<naver.maps.Marker[]>([]);
  const infoWindowRef = useRef<naver.maps.InfoWindow | null>(null);
  const zoomDebounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const dragDebounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const polygonRef = useRef<naver.maps.Polygon | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const currentRequestIdRef = useRef(0);

  const clearMarkers = useCallback(() => {
    storeMarkersRef.current.forEach((marker) => marker.setMap(null));
    storeMarkersRef.current = [];
  }, []);

  const fetchAndDisplayGroupStores = useCallback(
    (targetMap: naver.maps.Map, requestId: number) => {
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

  // 지도 상태 저장
  useEffect(() => {
    if (!map) return;

    const saveMapState = () => {
      const center = map.getCenter() as naver.maps.LatLng;
      const zoom = map.getZoom();
      const timestamp = Date.now();
      sessionStorage.setItem(
        "mapState",
        JSON.stringify({
          lat: center.lat(),
          lng: center.lng(),
          zoom,
          timestamp,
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
      {/* 지도 영역 */}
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

      {/* 네이버 지도 스크립트 */}
      <Script
        src={`https://openapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID}`}
        strategy="afterInteractive"
      />

      {/* 로딩 인디케이터 */}
      {/* {isLoading && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-40 bg-white px-4 py-2 rounded-full shadow-lg">
          <span className="text-sm text-gray-600">지도 로딩 중...</span>
        </div>
      )} */}

      {/* 에러 메시지 */}
      {loadError && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-40 bg-red-50 px-4 py-2 rounded-lg shadow-lg border border-red-200 max-w-xs">
          <p className="text-sm text-red-600">{loadError}</p>
          <button
            onClick={() => map && updateMapMarkers(map)}
            className="mt-2 text-xs text-red-700 underline"
          >
            다시 시도
          </button>
        </div>
      )}

      {/* 이 지역 재검색 버튼 */}
      {/* {isMapMoved && (
        <SearchHereButton
          onClick={() => map && updateMapMarkers(map)}
          setIsMapMoved={setIsMapMoved}
        />
      )} */}

      {/* 상세 정보 숨기기 버튼 */}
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
            숨기기
          </Button>
        </div>
      )}

      {/* 상세 정보 카드 */}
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
              (selectedStore as GroupStoreDataType).thumbnailUrl ||
              "https://placehold.co/60x60/png"
            }
            title={selectedStore.name}
            region={selectedStore.address}
            storeGroupCount={
              (selectedStore as GroupStoreDataType).storeGroupCount || 0
            }
            collaboCount={
              (selectedStore as GroupStoreDataType).collaboCount || 0
            }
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

      {/* 검색어가 있을 때 지도 보기 버튼 */}
      {searchTerm && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-30">
          <Button
            variant="primary"
            size="md"
            isRounded
            onClick={() => {
              router.push(`/map/search/${encodeURIComponent(searchTerm)}`);
            }}
            className="!max-w-fit"
          >
            지도 보기
          </Button>
        </div>
      )}
    </div>
  );
}

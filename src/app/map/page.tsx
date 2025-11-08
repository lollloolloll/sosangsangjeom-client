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

/*
// 사용자의 현재 위치를 지도에 설정
function LocationSetter({
  map, // 현재 네이버 지도 객체
  isInitialPositioned, // 위치가 이미 설정되었는지 여부
  setIsInitialPositioned, // 위치 설정 여부 갱신 함수
  userMarkerRef, // 사용자 위치를 표시할 마커 ref
}: {
  map: naver.maps.Map;
  isInitialPositioned: boolean;
  setIsInitialPositioned: (value: boolean) => void;
  userMarkerRef: React.MutableRefObject<naver.maps.Marker | null>;
}) {
  useEffect(() => {
    if (!map || isInitialPositioned) return; // 지도 객체 없거나 이미 위치 설정됨

    const handlePosition = async (latitude: number, longitude: number) => {
      const userLatLng = new window.naver.maps.LatLng(latitude, longitude);

      // 지도 중심을 현재 위치로 설정
      map.setCenter(userLatLng);

      // 기존 사용자 마커 제거
      if (userMarkerRef.current) {
        userMarkerRef.current.setMap(null);
      }

      // 새 사용자 위치 마커 생성
      const marker = new window.naver.maps.Marker({
        position: userLatLng,
        map,
        title: "현재 위치",
      });

      userMarkerRef.current = marker;

      setIsInitialPositioned(true); // 위치 설정 완료로 표시
    };

    // 브라우저 위치 정보 요청
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        handlePosition(latitude, longitude); // 현재 위치 사용
      },
      (err) => {
        console.error("위치 정보 조회 실패:", err);
        // 실패 시 기본 좌표 사용
        handlePosition(37.5660748, 126.9784292);
      },
      {
        enableHighAccuracy: true, // 고정밀도 사용
        timeout: 10000, // 10초 내 미수신 시 실패
      }
    );
  }, [map, isInitialPositioned, setIsInitialPositioned, userMarkerRef]);

  return null;
}
*/

export default function MapPage() {
  const router = useRouter();

  const [map, setMap] = useState<naver.maps.Map | null>(null);
  const [isMapMoved, setIsMapMoved] = useState(false);

  const [selectedStore, setSelectedStore] = useState<
    StoreDataType | GroupStoreDataType | null
  >(null);

  const searchTerm = searchStore((s) => s.searchTerm);

  const mapRef = useRef<HTMLDivElement>(null);
  const storeMarkersRef = useRef<naver.maps.Marker[]>([]);

  const infoWindowRef = useRef<naver.maps.InfoWindow | null>(null);
  const zoomDebounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const polygonRef = useRef<naver.maps.Polygon | null>(null);

  const clearMarkers = () => {
    storeMarkersRef.current.forEach((marker) => marker.setMap(null));
    storeMarkersRef.current = [];
  };

  const fetchAndDisplayGroupStores = useCallback(
    async (targetMap: naver.maps.Map) => {
      const activeMap = targetMap ?? map;
      if (!activeMap) return;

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

      const newMarkers = MOCK_GROUP_STORES.map((group) => {
        const position = new window.naver.maps.LatLng(
          group.latitude,
          group.longitude
        );
        const marker = new window.naver.maps.Marker({
          position,
          map: activeMap,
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
            anchor: new window.naver.maps.Point(18, 18),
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
              map: activeMap,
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
          infoWindow.open(activeMap, marker);
        });

        window.naver.maps.Event.addListener(marker, "mouseout", () => {
          infoWindow.close();
        });

        return marker;
      });

      storeMarkersRef.current = newMarkers;
    },
    [map]
  );

  const fetchAndDisplayIndividualStores = useCallback(
    async (targetMap: naver.maps.Map) => {
      const activeMap = targetMap ?? map;
      if (!activeMap) return;

      const center = activeMap.getCenter() as naver.maps.LatLng;
      const latitude = center.lat();
      const longitude = center.lng();

      try {
        const res = await getStores({
          page: 1,
          take: 20,
          latitude,
          longitude,
        });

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
            map: activeMap,
            icon: {
              url: "/icons/map_store.svg",
            },
          });

          const showInfoWindow = () => {
            const content = `<div class="custom-info-window"><img src="/icons/shop.svg" alt="상점 아이콘" width="16" height="16" /><span>${store.name}</span></div>`;
            infoWindow.setContent(content);
            infoWindow.open(activeMap, marker);
          };

          window.naver.maps.Event.addListener(
            marker,
            "mouseover",
            showInfoWindow
          );
          window.naver.maps.Event.addListener(marker, "mouseout", () => {
            infoWindow.close();
          });
          window.naver.maps.Event.addListener(marker, "click", () => {
            setSelectedStore(store as StoreDataType);
          });

          return marker;
        });

        storeMarkersRef.current = newMarkers;
      } catch (error) {
        console.error("상점 검색 실패:", error);
      }
    },
    [map]
  );

  const updateMapMarkers = useCallback(
    (targetMap: naver.maps.Map) => {
      clearMarkers();
      const zoom = targetMap.getZoom();

      if (zoom < CLUSTER_ZOOM_THRESHOLD) {
        fetchAndDisplayGroupStores(targetMap);
      } else {
        fetchAndDisplayIndividualStores(targetMap);
      }
    },
    [fetchAndDisplayGroupStores, fetchAndDisplayIndividualStores]
  );

  const initializeMap = useCallback(() => {
    if (!window.naver || !mapRef.current || map) return;

    const saved = sessionStorage.getItem("mapState");
    let center = new window.naver.maps.LatLng(37.5665, 126.978);
    let zoom = 14;

    if (saved) {
      const parsed = JSON.parse(saved);
      const now = Date.now();
      const delta = now - parsed.timestamp;
      if (delta < 1 * 60 * 1000) {
        center = new window.naver.maps.LatLng(parsed.lat, parsed.lng);
        zoom = parsed.zoom;
      } else {
        sessionStorage.removeItem("mapState");
      }
    }

    const mapInstance = new window.naver.maps.Map(mapRef.current, {
      center,
      zoom,
    });

    window.naver.maps.Event.addListener(mapInstance, "dragend", () => {
      setIsMapMoved(true);
      updateMapMarkers(mapInstance);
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
  }, [map, updateMapMarkers]);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.naver &&
      mapRef.current &&
      !map
    ) {
      initializeMap();
    }
  }, [map, initializeMap]);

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
      {/* <div className="w-full flex flex-col pt-2 gap-[0.625rem] z-10">
        <div className="relative px-4 z-10">
          <SearchInput
            value=""
            onChange={() => {}}
            placeholder="상점명, 지역으로 검색하세요"
          /> */}
      {/* 클릭 오버레이 */}
      {/* <div
            onClick={() => {
              router.push("/map/search");
            }}
            className="absolute inset-0 z-10"
          />
        </div>
        <div className="pl-4 z-10">
          <ChipList
            chipList={["음식점", "카페", "베이커리", "사진관"]}
            onChipClick={(chip) => console.log(chip)}
          />
        </div>
      </div> */}
      {/* 지도 위치 */}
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
        onLoad={() => initializeMap()}
      />
      {/* 사용자 위치 마커 */}
      {/* {map && (
        <LocationSetter
          map={map}
          isInitialPositioned={isInitialPositioned}
          setIsInitialPositioned={setIsInitialPositioned}
          userMarkerRef={userMarkerRef}
        />
      )} */}
      {/* 지도 이동 시 버튼 표시 */}
      {isMapMoved && (
        <SearchHereButton
          onClick={() => map && updateMapMarkers(map)}
          setIsMapMoved={setIsMapMoved}
        />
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
            숨기기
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

"use client";

import { useRouter } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef, useState } from "react";
// import ChipList from "@/widgets/chipList/ui/ChipList";
import FloatingSheet from "@/widgets/floatingSheet/ui/FloatingSheet";
import { searchStore } from "@/entities/search";
import { SearchHereButton } from "@/entities/map";
import {
  DetailedCollaborationItem,
  GetStoreAgreementsData,
} from "@/entities/collaboration";
import { GetStoreData, getStores } from "@/entities/store";
import { Button, getShortAddress, SearchInput } from "@/shared";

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
        handlePosition(37.55275934595698, 126.9770832180906);
      },
      {
        enableHighAccuracy: true, // 고정밀도 사용
        timeout: 10000, // 10초 내 미수신 시 실패
      }
    );
  }, [map, isInitialPositioned]);

  return null;
}

export default function MapPage() {
  const router = useRouter();

  const [map, setMap] = useState<naver.maps.Map | null>(null); // 네이버 지도 객체
  const [centerMarker, setCenterMarker] = useState<naver.maps.Marker | null>(
    null
  ); // 지도 중심 마커
  const [isInitialPositioned, setIsInitialPositioned] = useState(false); // 최초 위치 지정 여부
  const [isMapMoved, setIsMapMoved] = useState(false); // 지도가 이동되었는지 여부
  const [sheetPosition, setSheetPosition] = useState<
    "hidden" | "partial" | "full"
  >("partial"); // 하단 시트 높이
  const [storeData, setStoreData] = useState<GetStoreData[] | null>(null); // 사용자 주변 상점 정보

  const searchTerm = searchStore((s) => s.searchTerm); // 검색어 상태

  const mapRef = useRef<HTMLDivElement>(null);
  const storeMarkersRef = useRef<naver.maps.Marker[]>([]); // 상점 마커 리스트
  const userMarkerRef = useRef<naver.maps.Marker | null>(null); // 사용자 위치 마커

  // 지도 초기화 함수
  const initializeMap = () => {
    if (!window.naver || !mapRef.current || map) return;

    // 세션에서 이전 지도 상태 불러오기
    const saved = sessionStorage.getItem("mapState");
    let center = new window.naver.maps.LatLng(37.5665, 126.978); // 기본 중심
    let zoom = 14;

    if (saved) {
      const parsed = JSON.parse(saved);
      const now = Date.now();
      const delta = now - parsed.timestamp;

      // 1분 이내면 복원
      if (delta < 1 * 60 * 1000) {
        center = new window.naver.maps.LatLng(parsed.lat, parsed.lng);
        zoom = parsed.zoom;
        setIsInitialPositioned(true); // 세션 복원 성공 시 위치 설정 완료
      } else {
        sessionStorage.removeItem("mapState"); // 오래됐으면 초기화
      }
    }

    // 지도 생성
    const mapInstance = new window.naver.maps.Map(mapRef.current, {
      center,
      zoom,
    });

    // 이전 사용자 마커 제거 후 새 마커 추가
    if (userMarkerRef.current) {
      userMarkerRef.current.setMap(null);
    }

    const marker = new window.naver.maps.Marker({
      position: center,
      map: mapInstance,
      title: "마지막 위치",
    });

    userMarkerRef.current = marker;

    // 지도 이동 감지
    window.naver.maps.Event.addListener(mapInstance, "dragend", () => {
      setIsMapMoved(true);
    });

    setMap(mapInstance);

    // 최초 상점 검색
    handleSearchStores(mapInstance);
  };

  // 스크립트 로딩 후 지도 초기화
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.naver && mapRef.current && !map) {
      initializeMap();
    }
  }, [typeof window !== "undefined" && window.naver, mapRef.current, map]);

  // 지도 상태 저장 (종료 시점에)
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

    // 저장은 unmount 시 또는 beforeunload 시에
    window.addEventListener("beforeunload", saveMapState);
    return () => {
      saveMapState();
      window.removeEventListener("beforeunload", saveMapState);
    };
  }, [map]);

  // 현재 중심 위치 기반으로 상점 검색
  const handleSearchStores = async (targetMap?: naver.maps.Map) => {
    const activeMap = targetMap ?? map;
    if (!activeMap) return;

    // 기존 마커 제거
    storeMarkersRef.current.forEach((marker) => marker.setMap(null));
    storeMarkersRef.current = [];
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

      // agreements가 존재하고 1개 이상인 상점만 필터링
      const storesWithAgreements = res.data.filter(
        (store) =>
          Array.isArray(store.agreements) &&
          store.agreements.length > 0 &&
          store.latitude !== null &&
          store.longitude !== null
      );

      setStoreData(storesWithAgreements);

      const newMarkers = storesWithAgreements.map((store) => {
        const position = new window.naver.maps.LatLng(
          store.latitude as number,
          store.longitude as number
        );
        const marker = new window.naver.maps.Marker({
          position,
          map: activeMap,
          title: store.name,
          icon: {
            url: "/icons/map_store.svg",
          },
        });

        return marker;
      });

      storeMarkersRef.current = newMarkers;
    } catch (error) {
      console.error("상점 검색 실패:", error);
    }
  };

  useEffect(() => {
    if (map && isInitialPositioned) {
      handleSearchStores(map);
    }
  }, [map, isInitialPositioned]);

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
          height:
            sheetPosition === "hidden"
              ? "85%"
              : sheetPosition === "partial"
              ? "60%"
              : "85%",
        }}
      />

      {/* 지도 스크립트 */}
      <Script
        src={`https://openapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID}`}
        strategy="afterInteractive"
        onLoad={() => {
          initializeMap();
        }}
      />

      {/* 사용자 위치 마커 */}
      {map && (
        <LocationSetter
          map={map}
          isInitialPositioned={isInitialPositioned}
          setIsInitialPositioned={setIsInitialPositioned}
          userMarkerRef={userMarkerRef}
        />
      )}

      {/* 지도 이동 시 버튼 표시 */}
      {isMapMoved && (
        <SearchHereButton
          map={map}
          centerMarker={centerMarker}
          setCenterMarker={setCenterMarker}
          setIsMapMoved={setIsMapMoved}
          onSearch={handleSearchStores}
          userMarkerRef={userMarkerRef}
        />
      )}

      {/* 하단 시트 - 협업 상점 목록 */}
      <FloatingSheet
        location={"사용자 위치"}
        onHeaderSortClick={(chip) => {
          console.log(chip);
        }}
        onPositionChange={(pos) => setSheetPosition(pos)}
      >
        {storeData === null ? (
          <div className="py-8 text-center text-subheadline text-gray-400">
            불러오는 중...
          </div>
        ) : storeData.length > 0 ? (
          storeData.flatMap((store) =>
            store.agreements.map((agreement: GetStoreAgreementsData) => (
              <DetailedCollaborationItem
                key={`store-${store.id}-agreement-${agreement.id}`}
                thumbnailUrl={store.thumbnail}
                title={agreement.title}
                category={agreement.agreementsCategory?.value}
                region={getShortAddress(store.address)}
                storename={store.name}
                isLiked={false}
                likedCount={agreement._count.agreementsLike}
                onLikeToggle={() => {}}
                onClick={(e) => {
                  e.stopPropagation();
                  router.push(`/collaborations/${agreement.id}`);
                }}
              />
            ))
          )
        ) : (
          <div className="flex flex-col items-center justify-center gap-1 py-8">
            <p className="text-body font-bold text-Chateau-Green-400">
              결과가 없어요!
            </p>
            <p className="text-subheadline text-gray-500">
              지도를 이동하여 다른 상점을 찾아보세요.
            </p>
          </div>
        )}
      </FloatingSheet>

      {/* 하단 고정 목록보기 버튼 */}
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

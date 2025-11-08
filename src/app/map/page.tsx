"use client";

import { useRouter } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
// import ChipList from "@/widgets/chipList/ui/ChipList";
import { searchStore } from "@/entities/search";
import { SearchHereButton, DetailGroupStoreItem } from "@/entities/map";
import { getStores } from "@/entities/store";
import { Button } from "@/shared";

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

  const [map, setMap] = useState<naver.maps.Map | null>(null); // 네이버 지도 객체
  const [centerMarker, setCenterMarker] = useState<naver.maps.Marker | null>(
    null
  ); // 지도 중심 마커
  const [isInitialPositioned, setIsInitialPositioned] = useState(false); // 최초 위치 지정 여부
  const [isMapMoved, setIsMapMoved] = useState(false); // 지도가 이동되었는지 여부
  const [isDetailVisible, setIsDetailVisible] = useState(false);

  const searchTerm = searchStore((s) => s.searchTerm); // 검색어 상태

  const mapRef = useRef<HTMLDivElement>(null);
  const storeMarkersRef = useRef<naver.maps.Marker[]>([]); // 상점 마커 리스트
  const userMarkerRef = useRef<naver.maps.Marker | null>(null); // 사용자 위치 마커
  const infoWindowRef = useRef<naver.maps.InfoWindow | null>(null);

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

    window.naver.maps.Event.addListener(mapInstance, "click", () => {
      if (infoWindowRef.current) {
        infoWindowRef.current.close();
      }
    });

    setMap(mapInstance);

    // 최초 상점 검색
    handleSearchStores(mapInstance);
  };

  // 스크립트 로딩 후 지도 초기화
  useEffect(() => {
    const isReady =
      typeof window !== "undefined" && window.naver && mapRef.current && !map;
    if (isReady) {
      initializeMap();
    }
  }, [map, initializeMap]);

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
    let currentClickedMarker: naver.maps.Marker | null = null;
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

      /**
       * agreements가 존재하고 1개 이상인 상점만 필터링
       *  -> 현재는 agreements 체크 제외
       * @author 동근
       */
      const storesWithAgreements = res.data.filter(
        (store) => store.latitude !== null && store.longitude !== null
      );

      // InfoWindow 초기화 부분 수정
      if (!infoWindowRef.current) {
        infoWindowRef.current = new window.naver.maps.InfoWindow({
          content: "",
          backgroundColor: "transparent",
          borderColor: "transparent", // 테두리 없음
          borderWidth: 0,
          anchorSize: new window.naver.maps.Size(0, 0), // 기본 꼬리 제거
          anchorSkew: false,
          pixelOffset: new window.naver.maps.Point(0, -15), // 위치 미세 조정 (상황에 맞게 조절)
        });
      }

      const infoWindow = infoWindowRef.current;
      const newMarkers = storesWithAgreements.map((store) => {
        const position = new window.naver.maps.LatLng(
          store.latitude as number,
          store.longitude as number
        );
        const marker = new window.naver.maps.Marker({
          position,
          map: activeMap,
          // title: store.name,
          icon: {
            url: "/icons/map_store.svg",
          },
        });

        let isClickOpen = false;
        // 이 부분은 루프 밖으로 빼는 것이 더 좋습니다만, 일단 기능 구현을 위해 그대로 둡니다.
        window.naver.maps.Event.addListener(activeMap, "click", () => {
          currentClickedMarker = null;
          isClickOpen = false; // 다른 곳 클릭 시 isClickOpen 상태도 초기화
          if (infoWindow.getMap()) {
            infoWindow.close();
          }
        });

        const showInfoWindow = () => {
          // setContent 부분 수정
          const content = `  <div class="custom-info-window">
      <img src="/icons/shop.svg" alt="상점 아이콘" width="16" height="16" />
      <span>${store.name}</span>
    </div>`;
          infoWindow.setContent(content);
          infoWindow.open(activeMap, marker);
        };

        // PC: 호버 시 표시
        window.naver.maps.Event.addListener(marker, "mouseover", () => {
          if (currentClickedMarker !== marker) {
            showInfoWindow();
          }
        });

        // PC: 호버 해제 시 닫기
        window.naver.maps.Event.addListener(marker, "mouseout", () => {
          if (!isClickOpen) {
            infoWindow.close();
          }
        });

        // PC/Mobile: 클릭 시 고정
        window.naver.maps.Event.addListener(marker, "click", () => {
          // 이미 열려있는 정보창이 현재 마커의 것이면 닫고, 아니면 새로 연다.
          if (currentClickedMarker === marker && infoWindow.getMap()) {
            infoWindow.close();
            currentClickedMarker = null;
            isClickOpen = false;
          } else {
            currentClickedMarker = marker;
            isClickOpen = true;
            showInfoWindow();
          }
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
  }, [map, isInitialPositioned, handleSearchStores]);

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

      {/* 지도 스크립트 */}
      <Script
        src={`https://openapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID}`}
        strategy="afterInteractive"
        onLoad={() => {
          initializeMap();
        }}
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
          map={map}
          centerMarker={centerMarker}
          setCenterMarker={setCenterMarker}
          setIsMapMoved={setIsMapMoved}
          onSearch={handleSearchStores}
          userMarkerRef={userMarkerRef}
        />
      )}

      <div
        className={clsx(
          "absolute left-1/2 -translate-x-1/2 z-30 transition-all duration-300 ease-in-out",
          isDetailVisible ? "bottom-[14rem]" : "bottom-20"
        )}
      >
        <Button
          variant="primary"
          size="md"
          isRounded
          onClick={() => setIsDetailVisible((prev) => !prev)}
        >
          {isDetailVisible ? "상세 정보 숨기기" : "상세 정보 보기"}
        </Button>
      </div>

      <div
        className={clsx(
          "absolute bottom-16 left-0 right-0 z-20 p-4  transition-transform duration-300 ease-in-out",
          isDetailVisible ? "translate-y-[3rem]" : "translate-y-full",
          "pb-[5rem]" // Navbar height + padding
        )}
      >
        <DetailGroupStoreItem
          thumbnailUrl="https://placehold.co/60x60/png"
          title="도봉산 옛길 골목형 상점가"
          region="서울시 강남구"
          storeGroupCount={5}
          collaboCount={3}
          onClick={() => {
            router.push(`/group-stores/1`);
          }}
        />
      </div>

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

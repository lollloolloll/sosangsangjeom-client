"use client";

import { Dispatch, SetStateAction } from "react";
import ResetIcon from "@icons/map_reset.svg";

interface ISearchHereButtonProps {
  map: naver.maps.Map | null;
  centerMarker: naver.maps.Marker | null;
  setCenterMarker: Dispatch<SetStateAction<naver.maps.Marker | null>>;
  setIsMapMoved: Dispatch<SetStateAction<boolean>>;
  onSearch: (map: naver.maps.Map) => void;
  userMarkerRef: React.MutableRefObject<naver.maps.Marker | null>;
}

export default function SearchHereButton({
  map,
  centerMarker,
  setCenterMarker,
  setIsMapMoved,
  onSearch,
  userMarkerRef,
}: ISearchHereButtonProps) {
  if (!map) return null;

  const handleClick = async () => {
    const center = map.getCenter() as naver.maps.LatLng;
    if (!center) return;

    console.log("지도 중심 좌표:", center.lat(), center.lng());

    // 기존 마커 제거
    if (userMarkerRef.current) {
      userMarkerRef.current.setMap(null);
    }

    // 지도 중심에 마커 표시
    if (centerMarker) {
      centerMarker.setPosition(center);
    } else {
      const newMarker = new window.naver.maps.Marker({
        position: center,
        map,
        title: "지도 중심 위치",
      });
      userMarkerRef.current = newMarker;
      setCenterMarker(newMarker);
    }

    setIsMapMoved(false);

    onSearch(map);
  };

  return (
    <button
      onClick={handleClick}
      className="absolute top-28 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 px-3 py-[0.38rem] bg-white border border-gray-300 rounded-full text-callout text-Chateau-Green-400"
    >
      <ResetIcon />현 지도에서 검색
    </button>
  );
}

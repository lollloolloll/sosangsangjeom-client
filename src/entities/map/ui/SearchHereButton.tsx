"use client";

import { Dispatch, SetStateAction } from "react";
import ResetIcon from "@icons/map_reset.svg";

interface ISearchHereButtonProps {
  onClick: () => void;
  setIsMapMoved: Dispatch<SetStateAction<boolean>>;
}

export default function SearchHereButton({
  onClick,
  setIsMapMoved,
}: ISearchHereButtonProps) {
  const handleClick = () => {
    onClick();
    setIsMapMoved(false);
  };

  return (
    <button
      onClick={handleClick}
      className="absolute top-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 px-3 py-[0.38rem] bg-white border border-gray-300 rounded-full text-callout text-Chateau-Green-400"
    >
      <ResetIcon />현 지도에서 검색
    </button>
  );
}

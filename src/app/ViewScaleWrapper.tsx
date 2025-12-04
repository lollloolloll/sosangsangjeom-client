"use client";

import { useState } from "react";

export default function ViewScaleWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLargeMode, setIsLargeMode] = useState(false);
  const SCALE_RATIO = 480 / 360;

  return (
    <>
      <div
        className={`w-full mx-auto h-full bg-gray-100 md:shadow-[0_0_12px_rgba(0,0,0,0.2)] transition-all duration-300 origin-top md:max-w-[360px]`}
        style={{
          // 확대 모드일 때만 zoom 적용
          // Navbar 등도 이 안에 포함되어 있다면 같이 커집니다.
          zoom: isLargeMode ? SCALE_RATIO : 1,
        }}
      >
        {children}
      </div>

      <button
        onClick={() => setIsLargeMode(!isLargeMode)}
        className="fixed bottom-5 right-5 z-[99999] flex items-center gap-2 rounded-full bg-black/80 px-4 py-3 text-white shadow-xl backdrop-blur-sm transition hover:bg-black"
      >
        <div
          className={`h-3 w-3 rounded-full transition-colors ${
            isLargeMode
              ? "bg-green-500 shadow-[0_0_8px_#22c55e]"
              : "bg-gray-400"
          }`}
        />
        <span className="text-xs font-bold">
          {isLargeMode ? "480px" : "360px"}
        </span>
      </button>
    </>
  );
}

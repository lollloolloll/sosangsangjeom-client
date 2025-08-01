"use client";

import { RefObject, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import Header from "@/widgets/header/ui/Header";

interface FloatingSheetProps {
  children: React.ReactNode;
  location: string;
  onHeaderSortClick: (chip: string | undefined) => void;
  scrollRef?: RefObject<HTMLDivElement>;
  onPositionChange?: (position: "hidden" | "partial" | "full") => void;
}

export default function FloatingSheet({
  children,
  location,
  onHeaderSortClick,
  scrollRef,
  onPositionChange,
}: FloatingSheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const startY = useRef<number | null>(null);
  const [position, setPosition] = useState<"hidden" | "partial" | "full">(
    "partial"
  );
  const [isMobile, setIsMobile] = useState(true);

  // 브라우저 너비 기준으로 모바일/PC 판단
  useEffect(() => {
    if (typeof window !== "undefined") {
      const handleResize = () => {
        setIsMobile(window.innerWidth < 768);
      };

      handleResize(); // 초기 감지
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, []);

  // 시트 위치 className
  const getTranslate = () => {
    if (!isMobile) return ""; // PC에서는 translate 적용 X

    switch (position) {
      case "hidden":
        return "translate-y-[calc(100%-15vh)]";
      case "partial":
        return "translate-y-[calc(100%-40vh)]";
      case "full":
        return "translate-y-10";
    }
  };

  const getPcStyle = () => {
    if (isMobile) return {};

    switch (position) {
      case "hidden":
        return {
          top: "calc(100% - 110px)",
          maxHeight: "110px",
        };
      case "partial":
        return {
          top: "calc(100% - 350px)",
          maxHeight: "350px",
        };
      case "full":
        return {
          top: "20px",
          maxHeight: "calc(100vh - 20px)",
        };
    }
  };

  // 모바일: 드래그 시작
  const handleTouchStart = (e: React.TouchEvent) => {
    if (!isMobile) return;
    startY.current = e.touches[0].clientY;
  };

  // 모바일: 드래그 끝
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!isMobile || startY.current === null) return;

    const endY = e.changedTouches[0].clientY;
    const delta = endY - startY.current;

    if (delta > 50) {
      // 아래로 스와이프
      if (position === "full") setPosition("partial");
      else if (position === "partial") setPosition("hidden");
    } else if (delta < -50) {
      // 위로 스와이프
      if (position === "hidden") setPosition("partial");
      else if (position === "partial") setPosition("full");
    }

    startY.current = null;
  };

  const handleBackdropClick = () => {
    setPosition("hidden");
  };

  // PC: 클릭으로 상태 전환
  const handleClickToggle = () => {
    if (!isMobile) {
      setPosition((prev) => (prev === "partial" ? "full" : "partial"));
    }
  };

  useEffect(() => {
    onPositionChange?.(position);
  }, [position, onPositionChange]);

  return (
    <>
      {/* backdrop (full 상태일 때만) */}
      {position === "full" && (
        <div className="fixed inset-0 z-20" onClick={handleBackdropClick} />
      )}

      <div
        ref={sheetRef}
        className={clsx(
          "fixed left-0 bottom-0 w-full px-4 bg-gray-100 rounded-t-[1.75rem] z-30 transition-all duration-300 ease-in-out",
          isMobile && getTranslate()
        )}
        style={getPcStyle()} // PC 전용 위치 계산
        // 모바일 터치 인터랙션
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* grab bar */}
        <div
          className="w-full flex justify-center py-2 cursor-grab"
          onClick={handleClickToggle}
        >
          <div className="w-8 h-1 rounded-xl bg-gray-400" />
        </div>

        <Header
          variant="floating"
          location={location}
          onSortClick={onHeaderSortClick}
        />

        {/* 본문 */}
        <div
          ref={scrollRef}
          className="overflow-y-auto scrollbar-hidden max-h-[calc(100vh-40px)]"
        >
          {children}
        </div>
      </div>
    </>
  );
}

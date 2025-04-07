"use client";

import { useRef, useState } from "react";
import clsx from "clsx";
import Header from "@/widgets/header/ui/Header";

interface FloatingSheetProps {
  children: React.ReactNode;
  location : string;
  onHeaderSortClick : React.MouseEventHandler<HTMLButtonElement>;
}

export default function FloatingSheet({ children, location, onHeaderSortClick }: FloatingSheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const startY = useRef<number | null>(null);
  const [position, setPosition] = useState<"hidden" | "partial" | "full">("partial");

  const getTranslate = () => {
    switch (position) {
      case "hidden":
        return "translate-y-[calc(100%-2rem)]";
      case "partial":
        return "translate-y-[calc(100%-33vh)]";
      case "full":
        return "translate-y-0";
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    startY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (startY.current === null) return;

    const endY = e.changedTouches[0].clientY;
    const delta = endY - startY.current;

    if (delta > 50) {
      if (position === "full") setPosition("partial");
      else if (position === "partial") setPosition("hidden");
    } else if (delta < -50) {
      if (position === "hidden") setPosition("partial");
      else if (position === "partial") setPosition("full");
    }

    startY.current = null;
  };

  const handleBackdropClick = () => {
    setPosition("hidden");
  };

  return (
    <>
      {position !== "hidden" && (
        <div
          className="fixed inset-0 z-40"
          onClick={handleBackdropClick}
        />
      )}

      <div
        ref={sheetRef}
        className={clsx(
          "fixed left-0 bottom-0 w-full bg-gray-100 rounded-t-[1.75rem] z-50 transition-transform duration-300 ease-in-out",
          getTranslate()
        )}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* grab bar */}
        <div className="w-full flex justify-center py-2 cursor-grab">
          <div className="w-8 h-1 rounded-xl bg-gray-400" />
        </div>
        <Header variant="floating" location={location} onSortClick={onHeaderSortClick}/>
        {/* 본문 */}
        <div className="overflow-y-auto max-h-[calc(100vh-40px)] px-4">
          {children}
        </div>
      </div>
    </>
  );
}
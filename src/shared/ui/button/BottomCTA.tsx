"use client";

import { PropsWithChildren, CSSProperties } from "react";
import clsx from "clsx";

type DesktopVariant = "static" | "sticky";

interface BottomCTAProps {
  className?: string;
  /** md 이상에서의 동작 (기본: static) */
  desktopVariant?: DesktopVariant;
  /** 내부 컨텐츠 최대 폭 (Tailwind max-w-* 클래스) */
  maxWidthClassName?: string; // 예: "max-w-screen-sm"
  style?: CSSProperties;
}

/** 모바일: fixed 하단 고정 / 데스크탑: static(기본) 또는 sticky */
export default function BottomCTA({
  children,
  className,
  desktopVariant = "static",
  maxWidthClassName = "max-w-screen-sm",
  style,
}: PropsWithChildren<BottomCTAProps>) {
  return (
    <div
      className={clsx(
        // 모바일: 하단 고정
        "fixed inset-x-0 z-50 md:inset-auto md:bottom-auto md:z-auto",
        // Dynamic bottom based on keyboard
        "bottom-[env(keyboard-inset-bottom,0px)]",
        // 데스크탑 동작 전환
        desktopVariant === "static" && "md:relative",
        desktopVariant === "sticky" && "md:sticky md:bottom-0",
        // 패딩: 모바일 safe-area 반영
        "px-4 pt-2 pb-[calc(env(safe-area-inset-bottom,0px)+12px)] md:pb-4",
        "supports-safe-area-inset-bottom:pb-[calc(env(safe-area-inset-bottom)+12px)]",
        className
      )}
      style={style}
    >
      <div className={clsx("mx-auto w-full", maxWidthClassName)}>
        {children}
      </div>
    </div>
  );
}

/** 본문에 붙여서, 모바일에서 고정 CTA 높이만큼 여백 확보 원본 84px */
export const mobileCtaPadding =
  "pb-[calc(120px+env(safe-area-inset-bottom,0px)+env(keyboard-inset-bottom,0px))] md:pb-16";

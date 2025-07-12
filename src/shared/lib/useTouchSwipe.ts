/**
 * useTouchSwipe 훅
 * - 모바일 터치 환경에서 좌/우 스와이프를 감지하여 콜백을 실행합니다.
 * - 사용자는 onSwipeLeft / onSwipeRight 콜백을 넘겨주면 됩니다.
 * - 최소 스와이프 거리(threshold)는 기본 50px로 설정되어 있습니다.
 */
"use client";

import { useRef } from "react";

export function useTouchSwipe(
  onSwipeLeft: () => void,
  onSwipeRight: () => void
) {
  // 터치 시작 X 좌표를 저장할 ref
  const startXRef = useRef<number | null>(null);

  // 사용자가 터치를 시작할 때 호출
  const handleTouchStart = (e: React.TouchEvent) => {
    startXRef.current = e.touches[0].clientX;
  };

  // 터치가 끝났을 때 좌/우 방향 감지
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (startXRef.current === null) return;

    const endX = e.changedTouches[0].clientX;
    const diffX = endX - startXRef.current;

    const threshold = 50; // 최소 스와이프 거리 (px)

    if (diffX < -threshold) {
      onSwipeLeft(); // 왼쪽으로 스와이프
    } else if (diffX > threshold) {
      onSwipeRight(); // 오른쪽으로 스와이프
    }

    // 초기화
    startXRef.current = null;
  };

  // JSX에서 스프레드할 수 있는 이벤트 핸들러 반환
  return {
    onTouchStart: handleTouchStart,
    onTouchEnd: handleTouchEnd,
  };
}

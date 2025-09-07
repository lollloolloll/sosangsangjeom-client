// src/shared/hooks/useSwipe.ts (새 파일 또는 기존 useTouchSwipe.ts를 수정)
"use client";

import { useRef } from "react";

interface SwipeHandlers {
  onTouchStart: (e: React.TouchEvent) => void;
  onTouchEnd: (e: React.TouchEvent) => void;
  onMouseDown: (e: React.MouseEvent) => void;
  onMouseUp: (e: React.MouseEvent) => void;
  onMouseLeave: (e: React.MouseEvent) => void;
  onDragStart: (e: React.DragEvent) => void;
}

/**
 * useSwipe 훅
 * - 모바일 터치와 데스크탑 마우스 드래그를 감지하여 좌/우 스와이프 콜백을 실행합니다.
 * - onSwipeLeft / onSwipeRight 콜백을 인자로 받습니다.
 * - 최소 스와이프 거리(threshold)는 기본 50px로 설정되어 있습니다.
 */
export function useSwipe(
  onSwipeLeft: () => void,
  onSwipeRight: () => void
): SwipeHandlers {
  const startXRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false); // 마우스 드래그 상태를 추적

  // 공통 로직: 스와이프가 끝났을 때 방향을 계산하고 콜백을 실행
  const handleSwipeEnd = (endX: number) => {
    if (startXRef.current === null) return;

    const diffX = endX - startXRef.current;
    const threshold = 30; // 최소 스와이프 거리 (px)

    if (diffX < -threshold) {
      onSwipeLeft(); // 왼쪽으로 스와이프
    } else if (diffX > threshold) {
      onSwipeRight(); // 오른쪽으로 스와이프
    }

    // 초기화
    startXRef.current = null;
    isDraggingRef.current = false;
  };

  // --- 터치 이벤트 핸들러 ---
  const handleTouchStart = (e: React.TouchEvent) => {
    startXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    handleSwipeEnd(e.changedTouches[0].clientX);
  };

  // --- 마우스 이벤트 핸들러 ---
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault(); // 이미지 드래그 등 기본 동작 방지
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    handleSwipeEnd(e.clientX);
  };

  // 마우스가 컴포넌트 밖으로 나갔을 때도 스와이프 종료로 간주
  const handleMouseLeave = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    handleSwipeEnd(e.clientX);
  };

  return {
    onTouchStart: handleTouchStart,
    onTouchEnd: handleTouchEnd,
    onMouseDown: handleMouseDown,
    onMouseUp: handleMouseUp,
    onMouseLeave: handleMouseLeave,
    // 브라우저의 기본 이미지 드래그 기능을 비활성화
    onDragStart: (e) => e.preventDefault(),
  };
}

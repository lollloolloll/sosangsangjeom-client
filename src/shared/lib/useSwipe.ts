// src/shared/hooks/useSwipe.ts (새 파일 또는 기존 useTouchSwipe.ts를 수정)
"use client";

import { useRef } from "react";

interface SwipeHandlers {
  onTouchStart: (e: React.TouchEvent) => void;
  onTouchEnd: (e: React.TouchEvent) => void;
  onMouseDown: (e: React.MouseEvent) => void;
  onMouseMove: (e: React.MouseEvent) => void; // Add mouse move handler
  onMouseUp: (e: React.MouseEvent) => void;
  onMouseLeave: (e: React.MouseEvent) => void;
  onDragStart: (e: React.DragEvent) => void;
}

interface SwipeHandlers {
  onTouchStart: (e: React.TouchEvent) => void;
  onTouchEnd: (e: React.TouchEvent) => void;
  onMouseDown: (e: React.MouseEvent) => void;
  onMouseMove: (e: React.MouseEvent) => void; // Add mouse move handler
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
): SwipeHandlers & { getHasSwiped: () => boolean } { // Return getHasSwiped function
  const startXRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false); // Tracks if mouse button is down
  const dragOccurredRef = useRef(false); // Tracks if a drag (significant movement) occurred

  // Common logic: calculate direction and execute callback when swipe ends
  const handleSwipeEnd = (endX: number) => {
    if (startXRef.current === null) return;

    const diffX = endX - startXRef.current;
    const threshold = 30; // Minimum swipe distance (px)

    if (diffX < -threshold) {
      onSwipeLeft(); // Swipe left
      dragOccurredRef.current = true; // Mark as dragged
    } else if (diffX > threshold) {
      onSwipeRight(); // Swipe right
      dragOccurredRef.current = true; // Mark as dragged
    }

    // Reset
    startXRef.current = null;
    isDraggingRef.current = false;
  };

  // --- Touch Event Handlers ---
  const handleTouchStart = (e: React.TouchEvent) => {
    startXRef.current = e.touches[0].clientX;
    dragOccurredRef.current = false; // Reset drag status on new touch
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    handleSwipeEnd(e.changedTouches[0].clientX);
  };

  // --- Mouse Event Handlers ---
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent default browser drag behavior (e.g., image drag)
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
    dragOccurredRef.current = false; // Reset drag status on new mouse down
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current || startXRef.current === null) return;

    const diffX = e.clientX - startXRef.current;
    const moveThreshold = 5; // Small threshold to consider it a drag, not just a click
    if (Math.abs(diffX) > moveThreshold) {
      dragOccurredRef.current = true;
    }
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    handleSwipeEnd(e.clientX);
  };

  // Consider swipe ended if mouse leaves the component while dragging
  const handleMouseLeave = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    handleSwipeEnd(e.clientX);
  };

  // Function to check if a drag occurred
  const getHasSwiped = () => dragOccurredRef.current;

  return {
    onTouchStart: handleTouchStart,
    onTouchEnd: handleTouchEnd,
    onMouseDown: handleMouseDown,
    onMouseMove: handleMouseMove, // Add mouse move handler
    onMouseUp: handleMouseUp,
    onMouseLeave: handleMouseLeave,
    // Disable default browser image drag functionality
    onDragStart: (e) => e.preventDefault(),
    getHasSwiped, // Return the function
  };
}

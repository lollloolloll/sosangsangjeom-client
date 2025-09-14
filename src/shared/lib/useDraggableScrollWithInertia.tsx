// src/shared/hooks/useDraggableScrollWithInertia.ts

import { useRef, useEffect, useCallback } from "react";

// 관성 효과를 위한 설정값
const FRICTION = 0.95;
const MIN_VELOCITY = 0.5;
const VELOCITY_TRACKING_INTERVAL = 100;

export function useDraggableScrollWithInertia() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeftStart = useRef(0);

  const velocity = useRef(0);
  const lastMoveTime = useRef(0);
  const lastMoveX = useRef(0);
  const animationFrameId = useRef<number | null>(null);

  const hasDragged = useRef(false);

  const momentumLoop = useCallback(() => {
    if (!scrollRef.current) return;

    scrollRef.current.scrollLeft += velocity.current;
    velocity.current *= FRICTION;

    if (Math.abs(velocity.current) > MIN_VELOCITY) {
      animationFrameId.current = requestAnimationFrame(momentumLoop);
    } else {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
        animationFrameId.current = null;
      }
    }
  }, []);

  // 변경점 1: 이벤트 핸들러의 파라미터 타입을 네이티브 MouseEvent로 변경
  const handleMouseDown = (e: MouseEvent) => {
    if (!scrollRef.current) return;

    if (animationFrameId.current) {
      cancelAnimationFrame(animationFrameId.current);
      animationFrameId.current = null;
    }

    isDragging.current = true;
    hasDragged.current = false;
    startX.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeftStart.current = scrollRef.current.scrollLeft;

    velocity.current = 0;
    lastMoveTime.current = Date.now();
    lastMoveX.current = e.pageX;
  };

  // 변경점 1: 이벤트 핸들러의 파라미터 타입을 네이티브 MouseEvent로 변경
  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current || !scrollRef.current) return;
    e.preventDefault();
    hasDragged.current = true;

    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    scrollRef.current.scrollLeft = scrollLeftStart.current - walk;

    const now = Date.now();
    const elapsed = now - lastMoveTime.current;
    if (elapsed > VELOCITY_TRACKING_INTERVAL) {
      const distance = e.pageX - lastMoveX.current;
      velocity.current = (distance / elapsed) * 15;
      lastMoveTime.current = now;
      lastMoveX.current = e.pageX;
    }
  };

  // 변경점 2: 함수를 useCallback으로 감싸서 의존성 변경 시에만 재생성되도록 함
  const handleMouseUpOrLeave = useCallback(() => {
    if (!isDragging.current) return;

    isDragging.current = false;

    // 관성 애니메이션 시작
    if (Math.abs(velocity.current) > MIN_VELOCITY) {
      animationFrameId.current = requestAnimationFrame(momentumLoop);
    }

    setTimeout(() => {
      hasDragged.current = false;
    }, 0);
  }, [momentumLoop]); // momentumLoop가 변경될 때만 이 함수도 변경됨

  const preventClick = useCallback(
    (originalOnClick: (e: React.MouseEvent) => void) =>
      (e: React.MouseEvent) => {
        if (hasDragged.current) {
          e.preventDefault();
          e.stopPropagation();
        } else {
          originalOnClick(e);
        }
      },
    []
  );

  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return;

    // 변경점 3: `handleMouseUpOrLeave`를 의존성 배열에 추가하기 위해 함수를 밖에서 정의
    const handleMouseUp = () => handleMouseUpOrLeave();
    const handleMouseLeave = () => handleMouseUpOrLeave();

    // 변경점 1: `as any` 캐스팅 제거
    element.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      element.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      element.removeEventListener("mouseleave", handleMouseLeave);

      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
    // 변경점 3: useEffect의 의존성 배열에 handleMouseUpOrLeave 추가
  }, [handleMouseUpOrLeave]);

  return { scrollRef, preventClick };
}

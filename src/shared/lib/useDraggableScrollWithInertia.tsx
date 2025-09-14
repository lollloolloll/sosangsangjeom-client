"use client";

import { useRef, useEffect, useCallback } from "react";

// 관성 효과를 위한 설정값 - 조정된 값들
const FRICTION = 0.95; // 마찰 계수 증가 (더 빨리 멈춤)
const MIN_VELOCITY = 0.5; // 애니메이션을 멈출 최소 속도 증가
const DRAG_MULTIPLIER = 1.5; // 드래그 감도 감소 (더 부드럽게)
const MAX_VELOCITY = 50; // 최대 속도 제한 추가

export function useDraggableScrollWithInertia() {
  const scrollRef = useRef<HTMLDivElement>(null);

  // 상태를 위한 Ref들
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeftStart = useRef(0);
  const hasDragged = useRef(false);

  // 관성을 위한 Ref들
  const velocity = useRef(0);
  const lastMoveX = useRef(0);
  const lastMoveTime = useRef(0);
  const animationFrameId = useRef<number | null>(null);

  // [수정] 관성 스크롤 애니메이션 루프 - 속도 제한 추가
  const momentumLoop = useCallback(() => {
    const element = scrollRef.current;
    if (!element) return;

    element.scrollLeft += velocity.current;
    velocity.current *= FRICTION;

    if (Math.abs(velocity.current) > MIN_VELOCITY) {
      animationFrameId.current = requestAnimationFrame(momentumLoop);
    }
  }, []);

  // 드래그 시작 (마우스/터치 공통 로직)
  const handleDragStart = useCallback((x: number) => {
    const element = scrollRef.current;
    if (!element) return;

    // 진행 중인 관성 애니메이션 중지
    if (animationFrameId.current) {
      cancelAnimationFrame(animationFrameId.current);
    }

    isDragging.current = true;
    hasDragged.current = false;
    startX.current = x - element.offsetLeft;
    scrollLeftStart.current = element.scrollLeft;
    velocity.current = 0;
    lastMoveX.current = x;
    lastMoveTime.current = performance.now();
  }, []);

  // [수정] 드래그 중 (마우스/터치 공통 로직) - 속도 계산 개선
  const handleDragMove = useCallback((x: number) => {
    const element = scrollRef.current;
    if (!isDragging.current || !element) return;

    hasDragged.current = true;

    const walk = (x - startX.current - element.offsetLeft) * DRAG_MULTIPLIER;
    element.scrollLeft = scrollLeftStart.current - walk;

    // 실시간으로 속도 계산 - 더 부드럽게 조정
    const now = performance.now();
    const elapsed = now - lastMoveTime.current;
    if (elapsed > 0) {
      const distance = lastMoveX.current - x;
      let newVelocity = (distance / elapsed) * 10; // 속도 계산 배수 감소

      // 최대 속도 제한
      newVelocity = Math.max(
        -MAX_VELOCITY,
        Math.min(MAX_VELOCITY, newVelocity)
      );
      velocity.current = newVelocity;
    }
    lastMoveX.current = x;
    lastMoveTime.current = now;
  }, []);

  // 드래그 종료 (마우스/터치 공통 로직)
  const handleDragEnd = useCallback(() => {
    if (!isDragging.current) return;
    isDragging.current = false;

    // [수정] 관성 애니메이션 시작 - 속도 한 번 더 제한
    velocity.current *= 0.7; // 드래그 종료 시 속도 감소

    if (Math.abs(velocity.current) > MIN_VELOCITY) {
      requestAnimationFrame(momentumLoop);
    }

    // 클릭 방지를 위해 hasDragged 상태를 다음 틱에서 리셋
    setTimeout(() => {
      hasDragged.current = false;
    }, 0);
  }, [momentumLoop]);

  // 마우스 이벤트 핸들러
  const onMouseDown = (e: MouseEvent) => handleDragStart(e.pageX);
  const onMouseMove = (e: MouseEvent) => {
    if (isDragging.current) {
      e.preventDefault(); // 드래그 중 텍스트 선택 등 방지
      handleDragMove(e.pageX);
    }
  };

  // 터치 이벤트 핸들러
  const onTouchStart = (e: TouchEvent) => handleDragStart(e.touches[0].pageX);
  const onTouchMove = (e: TouchEvent) => {
    if (isDragging.current) {
      // e.preventDefault(); // 주석 처리: 기본 세로 스크롤을 막지 않기 위함. 필요시 활성화.
      handleDragMove(e.touches[0].pageX);
    }
  };

  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return;

    // 네이티브 이벤트 리스너 등록
    element.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", handleDragEnd);
    element.addEventListener("mouseleave", handleDragEnd); // 컨테이너 밖으로 나가도 드래그 종료

    element.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false }); // 가로 스크롤 시 페이지 세로 스크롤 방지
    window.addEventListener("touchend", handleDragEnd);
    window.addEventListener("touchcancel", handleDragEnd);

    return () => {
      element.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", handleDragEnd);
      element.removeEventListener("mouseleave", handleDragEnd);

      element.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", handleDragEnd);
      window.removeEventListener("touchcancel", handleDragEnd);

      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [handleDragStart, handleDragMove, handleDragEnd]);

  // 클릭 방지 로직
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

  return { scrollRef, preventClick };
}

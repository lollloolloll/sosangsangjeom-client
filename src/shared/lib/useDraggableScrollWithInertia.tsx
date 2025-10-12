"use client";

import { useRef, useEffect, useCallback } from "react";

// 관성 효과를 위한 설정값 - 조정된 값들
const FRICTION = 0.95; // 마찰 계수 증가 (더 빨리 멈춤)
const MIN_VELOCITY = 0.5; // 애니메이션을 멈출 최소 속도 증가
const DRAG_MULTIPLIER = 1.5; // 드래그 감도 감소 (더 부드럽게)
const MAX_VELOCITY = 50; // 최대 속도 제한 추가

// iOS 감지 함수
const isIOS = () => {
  return (
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
};

export function useDraggableScrollWithInertia() {
  const scrollRef = useRef<HTMLDivElement>(null);

  // 상태를 위한 Ref들
  const isDragging = useRef(false);
  const startX = useRef(0);
  const startY = useRef(0); // Add startY to track initial Y position
  const scrollLeftStart = useRef(0);
  const hasDragged = useRef(false);
  const isVerticalScroll = useRef(false); // Add to detect vertical scroll intent
  const initialScrollTop = useRef(0); // Add to store initial window scroll position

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
  const handleDragStart = useCallback((x: number, y: number) => {
    const element = scrollRef.current;
    if (!element) return;

    // 진행 중인 관성 애니메이션 중지
    if (animationFrameId.current) {
      cancelAnimationFrame(animationFrameId.current);
    }

    isDragging.current = true;
    hasDragged.current = false;
    isVerticalScroll.current = false; // Reset vertical scroll intent
    startX.current = x; // Store raw x
    startY.current = y; // Store raw y
    scrollLeftStart.current = element.scrollLeft;
    initialScrollTop.current = window.scrollY; // Store initial window scroll
    velocity.current = 0;
    lastMoveX.current = x;
    lastMoveTime.current = performance.now();
  }, []);

  // [수정] 드래그 중 (마우스/터치 공통 로직) - 속도 계산 개선
  const handleDragMove = useCallback((x: number, y: number): boolean => {
    // Return boolean
    const element = scrollRef.current;
    if (!isDragging.current || !element) return false; // Return false if not dragging or no element

    // Determine drag direction on first significant move
    if (!hasDragged.current) {
      const deltaX = Math.abs(x - startX.current);
      const deltaY = Math.abs(y - startY.current);
      const DRAG_THRESHOLD = 10; // iOS에서 더 명확한 방향 감지를 위해 임계값 증가

      // iOS에서는 더 엄격한 방향 감지
      if (isIOS()) {
        // iOS에서는 세로 방향이 더 우세할 때 세로 스크롤로 판단
        if (deltaY > deltaX * 1.5 && deltaY > DRAG_THRESHOLD) {
          isVerticalScroll.current = true;
          return false; // Allow native vertical scroll, no horizontal drag handled
        } else if (deltaX > deltaY * 1.5 && deltaX > DRAG_THRESHOLD) {
          hasDragged.current = true; // Mark as dragged horizontally
        } else {
          // 아직 방향이 명확하지 않으면 대기
          return false;
        }
      } else {
        // 안드로이드에서는 기존 로직 유지
        if (deltaY > deltaX && deltaY > DRAG_THRESHOLD) {
          isVerticalScroll.current = true;
          return false; // Allow native vertical scroll, no horizontal drag handled
        } else if (deltaX > DRAG_THRESHOLD) {
          hasDragged.current = true; // Mark as dragged horizontally
        } else {
          // Not enough movement to determine direction yet, do nothing
          return false;
        }
      }
    }

    if (isVerticalScroll.current) {
      return false; // If determined as vertical scroll, do not handle horizontal drag
    }

    hasDragged.current = true; // Ensure hasDragged is true for horizontal drags

    const walk = (x - startX.current) * DRAG_MULTIPLIER; // Use raw startX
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

    return true; // Horizontal drag was handled
  }, []);

  // 드래그 종료 (마우스/터치 공통 로직)
  const handleDragEnd = useCallback(() => {
    if (!isDragging.current) return;
    isDragging.current = false;
    isVerticalScroll.current = false; // Reset vertical scroll intent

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
  const onMouseDown = useCallback(
    (e: MouseEvent) => handleDragStart(e.pageX, e.pageY),
    [handleDragStart]
  );

  const onMouseMove = useCallback(
    (e: MouseEvent) => {
      if (isDragging.current) {
        // For mouse events, preventDefault is generally safe for horizontal drags
        if (!isVerticalScroll.current) {
          e.preventDefault(); // Prevent text selection and vertical scroll if horizontal drag
        }
        handleDragMove(e.pageX, e.pageY);
      }
    },
    [handleDragMove]
  );

  // 터치 이벤트 핸들러
  const onTouchStart = useCallback(
    (e: TouchEvent) => {
      handleDragStart(e.touches[0].pageX, e.touches[0].pageY);

      // iOS에서는 초기 터치 시점에서 스크롤 위치 저장
      if (isIOS()) {
        const element = scrollRef.current;
        if (element) {
          initialScrollTop.current = element.scrollTop;
        }
      }
    },
    [handleDragStart]
  );

  const onTouchMove = useCallback(
    (e: TouchEvent) => {
      if (isDragging.current) {
        const didHandleHorizontalDrag = handleDragMove(
          e.touches[0].pageX,
          e.touches[0].pageY
        );

        // iOS에서는 수평 드래그가 처리되었을 때만 preventDefault 호출
        if (didHandleHorizontalDrag && e.cancelable) {
          e.preventDefault();
          e.stopPropagation();
        }

        // iOS에서 세로 스크롤이 감지된 경우, 원래 위치로 복원
        if (isIOS() && isVerticalScroll.current) {
          const element = scrollRef.current;
          if (element && element.scrollTop !== initialScrollTop.current) {
            element.scrollTop = initialScrollTop.current;
          }
        }
      }
    },
    [handleDragMove]
  );

  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return;

    // 네이티브 이벤트 리스너 등록
    element.addEventListener("mousedown", onMouseDown, { passive: false });
    window.addEventListener("mousemove", onMouseMove, { passive: false });
    window.addEventListener("mouseup", handleDragEnd, { passive: false });
    element.addEventListener("mouseleave", handleDragEnd, { passive: false }); // 컨테이너 밖으로 나가도 드래그 종료

    // iOS에서는 passive: false로 설정하여 preventDefault가 작동하도록 함
    const isIOSDevice = isIOS();
    const touchPassive = isIOSDevice ? false : true;

    element.addEventListener("touchstart", onTouchStart, {
      passive: touchPassive,
    });
    window.addEventListener("touchmove", onTouchMove, {
      passive: touchPassive,
    });
    window.addEventListener("touchend", handleDragEnd, {
      passive: touchPassive,
    });
    window.addEventListener("touchcancel", handleDragEnd, {
      passive: touchPassive,
    });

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
  }, [
    handleDragStart,
    handleDragMove,
    handleDragEnd,
    onMouseDown,
    onMouseMove,
    onTouchStart,
    onTouchMove,
  ]);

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

"use client";

import { useRef, useCallback, useEffect } from "react";

// Custom hook for draggable scroll
export const useDraggableScroll = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startPos = useRef(0);
  const scrollLeft = useRef(0);
  const hasDragged = useRef(false);

  const onMouseDown = useCallback((e: MouseEvent) => {
    if (!scrollRef.current) return;
    e.preventDefault();
    e.stopPropagation();
    isDragging.current = true;
    hasDragged.current = false;
    startPos.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeft.current = scrollRef.current.scrollLeft;
    scrollRef.current.style.cursor = "pointer"; // 수정: poiter -> grabbing
    scrollRef.current.style.userSelect = "none";
  }, []);

  const onMouseLeave = useCallback(() => {
    isDragging.current = false;
    if (scrollRef.current) {
      scrollRef.current.style.cursor = "pointer"; // 수정: pointer -> grab
      scrollRef.current.style.userSelect = "auto";
    }
  }, []);

  const onMouseUp = useCallback(() => {
    isDragging.current = false;
    if (scrollRef.current) {
      scrollRef.current.style.cursor = "pointer"; // 수정: pointer -> grab
      scrollRef.current.style.userSelect = "auto";
    }
  }, []);

  const onMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging.current || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startPos.current) * 1.5;
    if (Math.abs(walk) > 5) {
      hasDragged.current = true;
    }
    scrollRef.current.scrollLeft = scrollLeft.current - walk;
  }, []);

  useEffect(() => {
    const currentRef = scrollRef.current;
    if (!currentRef) return;
    if (currentRef) {
      // 초기 커서 설정
      currentRef.style.cursor = "pointer";

      currentRef.addEventListener("mousedown", onMouseDown);
      currentRef.addEventListener("mouseleave", onMouseLeave);
      window.addEventListener("mouseup", onMouseUp);
      window.addEventListener("mousemove", onMouseMove);
      // 터치 이벤트
      currentRef.addEventListener("touchstart", (e) => {
        if (!scrollRef.current) return;
        isDragging.current = true;
        startPos.current = e.touches[0].pageX - scrollRef.current.offsetLeft;
        scrollLeft.current = scrollRef.current.scrollLeft;
      });
      currentRef.addEventListener("touchmove", (e) => {
        if (!isDragging.current || !scrollRef.current) return;
        const x = e.touches[0].pageX - scrollRef.current.offsetLeft;
        const walk = (x - startPos.current) * 1.5;
        scrollRef.current.scrollLeft = scrollLeft.current - walk;
      });
      window.addEventListener("touchend", () => {
        isDragging.current = false;
      });

      return () => {
        currentRef.removeEventListener("mousedown", onMouseDown);
        currentRef.removeEventListener("mouseleave", onMouseLeave);
        window.removeEventListener("mouseup", onMouseUp);
        window.removeEventListener("mousemove", onMouseMove);
      };
    }
  }, [onMouseDown, onMouseLeave, onMouseUp, onMouseMove]);

  const preventClick = useCallback(
    (originalOnClick: React.MouseEventHandler<HTMLDivElement>) => {
      return (e: React.MouseEvent<HTMLDivElement>) => {
        if (hasDragged.current) {
          e.preventDefault();
          e.stopPropagation();
        } else {
          originalOnClick(e);
        }
        // 약간의 지연 후 리셋 (더 안정적)
        setTimeout(() => {
          hasDragged.current = false;
        }, 0);
      };
    },
    []
  );

  return { scrollRef, preventClick };
};

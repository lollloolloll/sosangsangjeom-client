import { useRef, useCallback, useEffect } from "react";

// Custom hook for draggable scroll
export const useDraggableScroll = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startPos = useRef(0);
  const scrollLeft = useRef(0);
  const hasDragged = useRef(false); // New ref to track if a drag occurred

  const onMouseDown = useCallback((e: MouseEvent) => {
    if (!scrollRef.current) return;
    e.preventDefault(); // Prevent default browser drag behavior
    e.stopPropagation(); // Prevent event from bubbling up
    isDragging.current = true;
    hasDragged.current = false; // Reset hasDragged on mouse down
    startPos.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeft.current = scrollRef.current.scrollLeft;
    scrollRef.current.style.cursor = "grabbing";
    scrollRef.current.style.userSelect = "none";
  }, []);

  const onMouseLeave = useCallback(() => {
    isDragging.current = false;
    if (scrollRef.current) {
      scrollRef.current.style.cursor = "grab";
      scrollRef.current.style.userSelect = "auto";
    }
  }, []);

  const onMouseUp = useCallback(() => {
    isDragging.current = false;
    if (scrollRef.current) {
      scrollRef.current.style.cursor = "grab";
      scrollRef.current.style.userSelect = "auto";
    }
  }, []);

  const onMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging.current || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startPos.current) * 1.5; // Adjust scroll speed
    if (Math.abs(walk) > 5) {
      // Threshold to consider it a drag
      hasDragged.current = true;
    }
    scrollRef.current.scrollLeft = scrollLeft.current - walk;
  }, []);

  useEffect(() => {
    const currentRef = scrollRef.current;
    if (currentRef) {
      currentRef.addEventListener("mousedown", onMouseDown);
      currentRef.addEventListener("mouseleave", onMouseLeave);
      // Attach mouseup and mousemove to document for better drag experience
      window.addEventListener("mouseup", onMouseUp);
      window.addEventListener("mousemove", onMouseMove);

      return () => {
        currentRef.removeEventListener("mousedown", onMouseDown);
        currentRef.removeEventListener("mouseleave", onMouseLeave);
        window.removeEventListener("mouseup", onMouseUp);
        window.removeEventListener("mousemove", onMouseMove);
      };
    }
  }, [onMouseDown, onMouseLeave, onMouseUp, onMouseMove]);

  // New function to prevent click if a drag occurred
  const preventClick = useCallback(
    (originalOnClick: React.MouseEventHandler<HTMLDivElement>) => {
      return (e: React.MouseEvent<HTMLDivElement>) => {
        if (hasDragged.current) {
          e.preventDefault(); // Prevent default click behavior
          e.stopPropagation(); // Stop event propagation
        } else {
          originalOnClick(e);
        }
        hasDragged.current = false; // Reset for next interaction
      };
    },
    []
  );

  return { scrollRef, preventClick }; // Return both scrollRef and preventClick
};

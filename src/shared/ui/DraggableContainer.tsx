// src/shared/ui/DraggableContainer.tsx

import React, { Children, cloneElement, isValidElement } from "react";
import { useDraggableScroll } from "@/shared/";

interface DraggableContainerProps {
  children: React.ReactNode;
  className?: string;
}

export default function DraggableContainer({
  children,
  className = "",
}: DraggableContainerProps) {
  const { scrollRef, preventClick } = useDraggableScroll();

  return (
    <div
      ref={scrollRef}
      className={`flex overflow-x-auto scrollbar-hidden cursor-grab ${className}`}
      style={{ touchAction: "pan-y" }} 
      onDragStart={(e) => e.preventDefault()}
    >
      {Children.map(children, (child) => {
        if (
          isValidElement(child) &&
          typeof child.props.onClick === "function"
        ) {
          return cloneElement(
            child as React.ReactElement<{
              onClick: React.MouseEventHandler<HTMLDivElement>;
            }>,
            {
              onClick: preventClick(child.props.onClick),
            }
          );
        }
        return child;
      })}
    </div>
  );
}

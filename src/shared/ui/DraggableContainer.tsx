// src/shared/ui/DraggableContainer.tsx
"use client";
import React, { Children, cloneElement, isValidElement } from "react";
import { useDraggableScrollWithInertia } from "@/shared";

interface DraggableContainerProps {
  children: React.ReactNode;
  className?: string;
}

export default function DraggableContainer({
  children,
  className = "",
}: DraggableContainerProps) {
  const { scrollRef, preventClick } = useDraggableScrollWithInertia();

  return (
    <div
      ref={scrollRef}
      // user-select: none 으로 드래그 시 텍스트 선택 방지
      className={`flex overflow-x-auto scrollbar-hidden cursor-pointer ${className}`}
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

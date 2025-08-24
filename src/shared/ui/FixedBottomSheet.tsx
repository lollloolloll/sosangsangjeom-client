// shared/ui/bottom-sheet/FixedBottomSheet.tsx
"use client";

import { ReactNode } from "react";
import Button from "./button/Button";

interface IFixedBottomSheetProps {
  title: string;
  children: ReactNode;
  leftButtonLabel: string;
  rightButtonLabel: string;
  onLeftClick: () => void;
  onRightClick: () => void;
}

export default function FixedBottomSheet({
  title,
  children,
  leftButtonLabel,
  rightButtonLabel,
  onLeftClick,
  onRightClick,
}: IFixedBottomSheetProps) {
  return (
    <div className="absolute inset-x-0 bottom-0 left-0 w-screen max-w-screen h-1/3 bg-white rounded-t-[1.75rem] flex flex-col z-50">
      {/* 타이틀 */}
      <h2 className="mt-5 px-4 py-2 text-title">{title}</h2>

      {/* 본문 영역 */}
      <div className="flex-1 overflow-y-auto px-4">{children}</div>

      {/* 버튼 영역 */}
      <div
        className={[
          "w-full flex px-4 pt-2 pb-[calc(env(safe-area-inset-bottom,0px)+12px)] gap-2",
          "supports-safe-area-inset-bottom:pb-[calc(env(safe-area-inset-bottom)+12px)]",
          "supports-keyboard-inset-bottom:pb-[calc(env(keyboard-inset-bottom)+12px)]",
        ].join(" ")}
      >
        <Button variant="secondary" size="lg" isRounded onClick={onLeftClick}>
          {leftButtonLabel}
        </Button>
        <Button variant="primary" size="lg" isRounded onClick={onRightClick}>
          {rightButtonLabel}
        </Button>
      </div>
    </div>
  );
}

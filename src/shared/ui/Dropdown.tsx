"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import DropdownItem from "./DropdownItem";

export interface IDropdownProps<T extends string> {
  dropdownList: T[];
  onDropdownItemClick: (dropdownItem: T) => void;
  selectedItem?: T;
  isOpen: boolean;
  onClose: () => void;
  position?: { top: number; left: number };
}

export default function Dropdown<T extends string>({
  dropdownList,
  onDropdownItemClick,
  selectedItem,
  isOpen,
  onClose,
  position = { top: 0, left: 0 },
}: IDropdownProps<T>) {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [isClient, setIsClient] = useState(false);

  // 1. 클라이언트 환경인지 확인 (SSR 오류 방지)
  useEffect(() => {
    setIsClient(true);
  }, []);

  // 2. 드롭다운 외부 클릭 감지
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    }
    // 드롭다운이 열려있을 때만 이벤트 리스너를 추가합니다.
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    // 컴포넌트가 언마운트되거나, isOpen 상태가 바뀔 때 리스너를 정리합니다.
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  // 3. 렌더링 조건: 클라이언트가 아니고, 열려있지 않으면 아무것도 보여주지 않습니다.
  if (!isClient || !isOpen) {
    return null;
  }

  // 4. Portal을 통해 렌더링될 JSX
  const dropdownContent = (
    <div
      ref={dropdownRef}
      className="fixed p-1 min-w-36 rounded-lg border border-gray-300 bg-white shadow-lg z-50"
      style={{
        top: `${position.top}px`,
        left: `${position.left}px`,
      }}
    >
      {dropdownList.map((dropdownItem) => (
        <DropdownItem
          key={dropdownItem}
          isSelected={dropdownItem === selectedItem}
          onClick={() => onDropdownItemClick(dropdownItem)}
        >
          {dropdownItem}
        </DropdownItem>
      ))}
    </div>
  );

  // 5. Portal을 사용하여 #portal-root에 렌더링합니다.
  // 스토리북 환경에서는 portal-root가 없을 수 있으므로 try-catch로 처리
  try {
    const portalRoot = document.getElementById("portal-root");
    if (portalRoot) {
      return createPortal(dropdownContent, portalRoot);
    } else {
      // portal-root가 없는 경우 (스토리북 환경) 일반 렌더링
      return dropdownContent;
    }
  } catch {
    // Storybook 환경에서는 일반 렌더링
    return dropdownContent;
  }
}

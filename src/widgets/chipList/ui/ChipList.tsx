"use client";
import { useCallback, useState, useRef } from "react";
import { Chip, Dropdown } from "@/shared";

interface IChipListProps<T extends string> {
  dropdown?: T[];
  chipList: T[];
  onChipClick: (chip: T | undefined) => void;
  onDropdownItemClick?: (dropdownItem: T) => void;
}

export default function ChipList<T extends string>({
  dropdown,
  chipList,
  onChipClick,
  onDropdownItemClick,
}: IChipListProps<T>) {
  const [selectedChip, setSelectedChip] = useState<T | undefined>(undefined);
  const [isDropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const [selectedDropdownItem, setSelectedDropdownItem] = useState<
    T | undefined
  >(dropdown ? dropdown[0] : undefined);

  const dropdownTriggerRef = useRef<HTMLDivElement>(null);
  // position 상태의 초기값을 null로 설정합니다.
  const [position, setPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);

  const handleDropdownToggle = () => {
    if (isDropdownOpen) {
      setDropdownOpen(false);
    } else {
      // 드롭다운을 열 때만 위치를 계산합니다.
      if (dropdownTriggerRef.current) {
        const rect = dropdownTriggerRef.current.getBoundingClientRect();
        setPosition({
          top: rect.bottom + 4, // 칩 바로 아래 + 4px 여백
          left: rect.left,
        });
        setDropdownOpen(true);
      }
    }
  };

  const handleChipClick = useCallback(
    (chip: T) => {
      const newSelectedChip = selectedChip === chip ? undefined : chip;
      setSelectedChip(newSelectedChip);
      onChipClick(newSelectedChip);
    },
    [onChipClick, selectedChip]
  );

  const handleDropdownItemClick = useCallback(
    (dropdownItem: T) => {
      const newSelectedChip =
        selectedChip === dropdownItem ? undefined : dropdownItem;
      setSelectedDropdownItem(dropdownItem);
      setSelectedChip(newSelectedChip);
      onChipClick(newSelectedChip); // 선택된 칩 상태도 업데이트
      onDropdownItemClick?.(dropdownItem);
      setDropdownOpen(false);
    },
    [onChipClick, onDropdownItemClick, selectedChip]
  );

  return (
    <div className="flex items-center gap-2">
      {dropdown && (
        <div className="relative" ref={dropdownTriggerRef}>
          <Chip
            isSelected={selectedDropdownItem === selectedChip}
            dropdown={true}
            onClick={handleDropdownToggle}
          >
            {selectedDropdownItem}
          </Chip>
          {/* position이 계산되었을 때만 Dropdown 컴포넌트를 렌더링합니다. */}
          {isDropdownOpen && position && (
            <Dropdown
              dropdownList={dropdown}
              onDropdownItemClick={handleDropdownItemClick}
              selectedItem={selectedDropdownItem}
              isOpen={isDropdownOpen}
              onClose={() => setDropdownOpen(false)}
              position={position}
            />
          )}
        </div>
      )}
      <div className="flex items-center gap-2">
        {chipList.map((chip) => (
          <Chip
            key={chip}
            isSelected={chip === selectedChip}
            dropdown={false}
            onClick={() => handleChipClick(chip)}
          >
            {chip}
          </Chip>
        ))}
      </div>
    </div>
  );
}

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
  const [position, setPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);

  const handleDropdownToggle = () => {
    if (isDropdownOpen) {
      setDropdownOpen(false);
      if (selectedChip === selectedDropdownItem) {
        setSelectedChip(undefined);
        onChipClick(undefined);
      }
    } else {
      if (dropdownTriggerRef.current) {
        const rect = dropdownTriggerRef.current.getBoundingClientRect();
        setPosition({
          top: rect.bottom,
          left: rect.left,
        });
        setDropdownOpen(true);
        if (selectedChip === selectedDropdownItem) {
          setSelectedChip(undefined);
          onChipClick(undefined);
        } else {
          setSelectedChip(selectedDropdownItem);
          onChipClick(selectedDropdownItem);
        }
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
      onChipClick(newSelectedChip);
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
            isDropdownOpen={isDropdownOpen}
            onClick={handleDropdownToggle}
          >
            {selectedDropdownItem}
          </Chip>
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

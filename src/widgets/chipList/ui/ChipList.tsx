import { useCallback, useState } from "react";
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
  const [selectedChip, setSelectedChip] = useState<T | undefined>(undefined); // 선택된 Chip
  const [isDropdownOpen, setDropdownOpen] = useState<boolean>(false); // Dropdown 열림 여부
  const [selectedDropdownItem, setSelectedDropdownItem] = useState<
    T | undefined
  >(dropdown ? dropdown[0] : undefined); // 선택된 DropdownItem

  const handleChipClick = useCallback(
    (chip: T) => {
      setSelectedChip((prevSelectedChip) =>
        prevSelectedChip === chip ? undefined : chip
      );
      onChipClick(selectedChip === chip ? undefined : chip);
    },
    [onChipClick, selectedChip]
  );

  const handleDropdownItemClick = useCallback(
    (dropdownItem: T) => {
      setSelectedDropdownItem(dropdownItem);
<<<<<<< HEAD
      handleChipClick(dropdownItem);
      onDropdownItemClick?.(dropdownItem);
      setDropdownOpen(false);
    },
    [onDropdownItemClick, handleChipClick]
  );

  return (
    <div className="w-full flex items-center gap-2">
      {/* 드롭다운이 있는 경우 */}
      {dropdown && (
        <div className="relative">
          <Chip
            isSelected={selectedDropdownItem === selectedChip}
=======
      onDropdownItemClick?.(dropdownItem);
      setDropdownOpen(false);
    },
    [onDropdownItemClick]
  );

  return (
    <div className="w-full flex items-center gap-2 overflow-y-scroll scrollbar-hidden">
      {/* 드롭다운이 있는 경우 */}
      {dropdown && (
        <div className="flex flex-col">
          <Chip
            isSelected={false}
>>>>>>> develop
            dropdown={true}
            onClick={() => setDropdownOpen((prev) => !prev)}
          >
            {selectedDropdownItem}
          </Chip>
          {isDropdownOpen && (
            <Dropdown
              dropdownList={dropdown}
              onDropdownItemClick={handleDropdownItemClick}
              selectedItem={selectedDropdownItem}
              isOpen={isDropdownOpen}
              onClose={() => setDropdownOpen(false)}
            />
          )}
        </div>
      )}
      {/* 일반 Chip 리스트 */}
      <div className="w-full flex items-center gap-2">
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

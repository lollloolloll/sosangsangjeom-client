import DownArrow from "@icons/chip_down_arrow.svg"


export interface IChipProps {
  children: string;
  isSelected: boolean;
  dropdown: boolean;
  onClick: React.MouseEventHandler<HTMLButtonElement>;
}

export default function Chip({children, isSelected, dropdown, onClick}: IChipProps) {
  const colorStyles = isSelected
    ? "bg-green-10 border-green-25 text-green-100"
    : "bg-gray-200 border-gray-300 text-gray-800";

  return (
    <button className={`inline-flex items-center justify-center px-3 py-1 h-[2rem] rounded-[1.875rem] gap-[0.25rem] border font-pretendard text-callout whitespace-nowrap ${colorStyles}`} onClick={onClick}>
      {children}
      {dropdown && (
        <DownArrow />
      )}
    </button>
  );
};

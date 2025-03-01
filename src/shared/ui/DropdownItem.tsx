export interface IDropdownItemProps {
  children: string;
  isSelected: boolean;
  onClick: React.MouseEventHandler<HTMLButtonElement>;
}

export default function DropdownItem({ children ,isSelected, onClick }: IDropdownItemProps) {
  const colorStyles = isSelected
    ? "bg-gray-300"
    : "bg-gray-100";

  return (
    <button
      className={`p-2 w-full flex items-center rounded-[0.25rem] text-callout cursor-pointer ${colorStyles}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

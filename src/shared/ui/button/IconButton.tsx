import clsx from "clsx";
import Badge from "../Badge";

interface IIconButtonProps {
  icon: React.ElementType;
  onClick?: React.MouseEventHandler<HTMLButtonElement> | (() => void);
  iconColor?: string;
  isSelected?: boolean;
  isDisabled?: boolean;
  badgeType?: "dot" | "number";
  badgeCount?: number;
}

export default function IconButton({
  icon: Icon,
  onClick,
  iconColor,
  isSelected,
  isDisabled,
  badgeType,
  badgeCount,
}: IIconButtonProps) {
  const badgePosition =
    badgeType === "dot"
      ? "top-1 right-1"
      : (badgeCount ?? 0) < 100
      ? "top-0 right-0"
      : "top-0 -right-2";

  const iconStyles = clsx(
    iconColor,
    !iconColor &&
      (isDisabled
        ? "text-gray-300"
        : isSelected
        ? "text-gray-800"
        : "text-gray-400")
  );

  return (
    <button
      className="relative flex items-center justify-center w-9 h-9 hover:bg-gray-200"
      onClick={onClick}
      disabled={isDisabled}
    >
      <Icon className={iconStyles} />
      {badgeType && (
        <Badge type={badgeType} count={badgeCount} position={badgePosition} />
      )}
    </button>
  );
}

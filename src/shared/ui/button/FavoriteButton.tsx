import Heart from "@icons/button_heart.svg";
import SHeart from "@icons/button_heart_s.svg";

interface IFavoriteButtonProps {
  isSelected: boolean;
  onToggle: React.MouseEventHandler<HTMLButtonElement>;
  count?: number;
  showCount?: boolean;
}

export default function FavoriteButton({
  isSelected,
  onToggle,
  count,
  showCount = false,
}: IFavoriteButtonProps) {
  const displayCount = (count ?? 0) > 99 ? "99+" : count;

  const colorStyles = isSelected ? "text-Wild-Watermelon-500" : "text-gray-300";

  return (
    <button
      onClick={onToggle}
      className="flex items-center gap-1"
      type="button"
    >
      {showCount ? (
        <SHeart className={colorStyles} />
      ) : (
        <Heart className={colorStyles} />
      )}

      {showCount && (
        <span className="text-subheadline text-gray-700">{displayCount}</span>
      )}
    </button>
  );
}

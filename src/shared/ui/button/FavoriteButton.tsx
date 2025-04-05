import Heart from "@icons/button_heart.svg";

interface IFavoriteButtonProps {
  isSelected: boolean;
  onToggle: () => void;
}

export default function FavoriteButton({ isSelected, onToggle }: IFavoriteButtonProps) {
  const colorStyles = isSelected
    ? "text-Wild-Watermelon-500"
    : "text-gray-300";

  return (
    <button onClick={onToggle} className="w-6 h-6">
      <Heart className={colorStyles} />
    </button>
  );
}

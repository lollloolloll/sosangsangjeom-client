import FavoriteButton from "@/shared/ui/button/FavoriteButton";
import Thumbnail from "@/shared/ui/Thumbnail";

interface ICollaborationItemProps {
  thumbnailUrl?: string;
  title: string;
  description: string;
  category: string;
  distance: string;
  coupon?: string;
  liked: boolean;
  onLikeToggle: () => void;
}

export default function CollaborationItem({
  thumbnailUrl,
  title,
  description,
  category,
  distance,
  coupon,
  liked,
  onLikeToggle
}: ICollaborationItemProps) {
  return (
    <div className="w-full flex items-center gap-4 py-4 border-b border-gray-300 bg-white">
      <Thumbnail src={thumbnailUrl} alt={title} />

      <div className="w-full flex flex-col flex-1 gap-1 overflow-hidden">
        <div className="flex flex-row items-center justify-between">
          <p className="w-full text-headline font-bold truncate">{title}</p>
          <FavoriteButton isSelected={liked} onToggle={onLikeToggle}/>
        </div>
        <p className="text-callout text-gray-700 truncate">{description}</p>
        <p className="text-subheadline font-medium text-gray-700 truncate">
          {category} · {distance} ·{" "}
          <span className="text-Chateau-Green-400 font-bold">{coupon}</span>
        </p>
      </div>
    </div>
  );
}

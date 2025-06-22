import { Thumbnail, FavoriteButton } from "@/shared";
import BadgeVerified from "@icons/badge-verified.svg";

interface IDetailedCollaborationItem {
  thumbnailUrl?: string;
  title: string;
  category: string;
  region: string;
  storename: string;
  liked: boolean;
  onLikeToggle: () => void;
  onClick: () => void;
}

export default function DetailedCollaborationItem({
  thumbnailUrl,
  title,
  category,
  region,
  storename,
  liked,
  onLikeToggle,
  onClick,
}: IDetailedCollaborationItem) {
  return (
    <div
      className="w-full flex items-center gap-4 py-4 border-b border-gray-300 bg-white cursor-pointer"
      onClick={onClick}
    >
      <Thumbnail
        src={thumbnailUrl}
        alt={title}
        aspectRatio="1/1"
        className="w-[4.5rem] h-[4.5rem]"
      />

      <div className="w-full flex flex-col gap-1">
        <p className="text-subheadline text-Wild-Watermelon-500">{category}</p>
        <p className="text-body font-bold text-gray-900">{title}</p>
        <div className="w-full flex justify-between">
          <div className="flex items-center gap-[0.125rem]">
            <p className="text-subheadline text-gray-700">
              {region} · {storename}
            </p>
            <BadgeVerified />
          </div>
          <FavoriteButton
            isSelected={liked}
            onToggle={onLikeToggle}
            count={12}
            showCount
          />
        </div>
      </div>
    </div>
  );
}

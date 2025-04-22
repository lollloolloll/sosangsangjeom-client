import { useRouter } from "next/navigation";
import { Thumbnail, FavoriteButton } from "@/shared";

interface IDetailedStoreListItem {
  thumbnailUrl?: string;
  storeId: number;
  name: string;
  description: string;
  category: string;
  distance: string;
  coupon?: string;
  liked: boolean;
  onLikeToggle: () => void;
}

export default function DetailedStoreListItem({
  thumbnailUrl,
  storeId,
  name,
  description,
  category,
  distance,
  coupon,
  liked,
  onLikeToggle,
}: IDetailedStoreListItem) {
  const router = useRouter();

  return (
    <div
      className="w-full flex items-center gap-4 py-4 border-b border-gray-300 bg-white cursor-pointer"
      onClick={() => {
        router.push(`/store/${storeId}`);
      }}
    >
      <Thumbnail src={thumbnailUrl} alt={name} aspectRatio="1/1" />

      <div className="w-full flex flex-col flex-1 gap-1 overflow-hidden">
        <div className="flex flex-row items-center justify-between">
          <p className="w-full text-headline font-bold truncate">{name}</p>
          <FavoriteButton isSelected={liked} onToggle={onLikeToggle} />
        </div>
        <p className="text-callout text-gray-700 truncate">{description}</p>
        <p className="text-subheadline font-medium text-gray-700 truncate">
          {category} · {distance}{" "}
        </p>
        {coupon && (
          <>
            {" · "}
            <span className="text-Chateau-Green-400 font-bold">{coupon}</span>
          </>
        )}
      </div>
    </div>
  );
}

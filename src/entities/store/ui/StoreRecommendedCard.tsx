import { Thumbnail } from "@/shared";

interface IStoreRecommendedCardItemProps {
  thumbnail: string | null;
  name: string;
  category: string;
  address: string | null;
  onClick: React.MouseEventHandler<HTMLButtonElement>;
}

export default function StoreRecommendedCard({
  thumbnail,
  name,
  category,
  address,
  onClick,
}: IStoreRecommendedCardItemProps) {
  return (
    <button
      className="min-w-40 max-w-40 flex flex-col items-start gap-1 py-2"
      onClick={onClick}
    >
      <Thumbnail
        src={thumbnail || undefined}
        alt={`${name}`}
        fullWidth
        aspectRatio="16/9"
      />
      <div className="flex flex-col justify-start items-start gap-[0.125rem]">
        <p className="w-full text-left text-body font-bold text-gray-900">
          {name}
        </p>
        <p className="w-full text-left text-callout text-gray-500">
          {category} · {address}
        </p>
      </div>
    </button>
  );
}

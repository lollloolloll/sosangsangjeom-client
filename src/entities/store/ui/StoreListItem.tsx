import { Avatar, Thumbnail } from "@/shared";

interface IStoreListItemProps {
  thumbnail: string | null;
  name: string;
  category: string;
  address: string | null;
  onClick?: () => void;
}

export default function StoreListItem({
  thumbnail,
  name,
  category,
  address,
  onClick,
}: IStoreListItemProps) {
  return (
    <button
      className="w-full flex items-start gap-3 py-5 px-4 border-b-[0.5px] border-gray-300"
      onClick={onClick}
    >
      <div className="w-12 overflow-hidden">
        {thumbnail ? (
          <Thumbnail src={thumbnail} alt={name} fullWidth aspectRatio="1/1" />
        ) : (
          <Avatar type="store" size="md" isSelected={false} />
        )}
      </div>
      <div className="flex flex-col items-start gap-1 text-left">
        <div className="flex flex-row items-center gap-2">
          <p className="text-body font-bold">{name}</p>
          <p className="text-subheadline text-gray-500">{category}</p>
        </div>
        <p className="text-body text-gray-700">{address}</p>
      </div>
    </button>
  );
}

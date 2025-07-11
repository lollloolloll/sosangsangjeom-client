import clsx from "clsx";
import { ProfileAvatar } from "@/shared";

interface IStoreProfileCardProps {
  thumbnailUrl: string;
  storeName: string;
  category: string;
  address?: string;
  isHost?: boolean;
  onClick?: () => void;
}

export default function StoreProfileCard({
  thumbnailUrl,
  storeName,
  category,
  address,
  isHost = false,
  onClick,
}: IStoreProfileCardProps) {
  return (
    <button
      onClick={onClick}
      className="w-full min-w-[12.5rem] flex items-center gap-4 p-4 rounded-lg bg-gray-200"
    >
      <ProfileAvatar url={thumbnailUrl} size="md" />
      <div className="flex flex-col gap-1">
        <p
          className={clsx("text-headline text-gray-900", {
            "font-bold": isHost,
            "font-medium": !isHost,
          })}
        >
          {storeName}
        </p>
        <p className="text-body text-gray-700">
          {isHost && address && <span>{address} </span>}
          <span>{category}</span>
        </p>
      </div>
    </button>
  );
}

import { ProfileAvatar } from "@/shared";
import UserThumb from "@/assets/icons/24/userThumb.svg";

interface IStoreProfileCardProps {
  thumbnailUrl?: string;
  storeName: string;
  category: string;
  address?: string | null;
  isHost?: boolean;
  onClick: () => void;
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
      className="w-full max-h-[5.125rem] flex items-center gap-4 p-4 rounded-lg bg-gray-200"
    >
      {thumbnailUrl ? (
        <ProfileAvatar url={thumbnailUrl} size="m" />
      ) : (
        <div className="relative w-12 h-12 rounded-full border border-white overflow-hidden bg-gray-300 flex items-center justify-center">
          <UserThumb
            className="w-auto h-auto"
            aria-label="기본 사용자 아바타"
          />
        </div>
      )}
      <div className="flex flex-col gap-1 text-left">
        <p className="text-headline text-gray-900 font-bold whitespace-nowrap">
          {storeName}
        </p>
        <p className="text-body text-gray-700 whitespace-nowrap">
          {isHost && address && <span>{address} </span>}
          <span>{category}</span>
        </p>
      </div>
    </button>
  );
}

import Image from "next/image";
import { Avatar } from "@/shared";

interface ChatParticipantProfileProps {
  image?: string;
  name: string;
  size?: "sm" | "md" | "lg" | "chatSide";
  isMine?: boolean;
}

export default function UserProfile({
  image,
  name,
  size = "md",
  isMine,
}: ChatParticipantProfileProps) {
  const sizeClasses = {
    sm: "max-w-8 max-h-8",
    md: "max-w-12 max-h-12",
    lg: "max-w-20 max-h-20",
    chatSide: "max-w-10.5 max-h-10.5",
  };

  const sizeValues = {
    sm: 32,
    md: 48,
    lg: 80,
    chatSide: 42,
  };

  return (
    <div className="flex items-center gap-2">
      {image ? (
        <Image
          src={image}
          alt={`${name} 썸네일`}
          width={sizeValues[size]}
          height={sizeValues[size]}
          className={`${sizeClasses[size]} rounded-full object-cover`}
        />
      ) : (
        <Avatar type="user" size={size} />
      )}
      <span className="text-gray-700">{name}</span>
      {isMine && (
        <span className="px-3 bg-Chateau-Green-50 rounded-[16px] text-Chateau-Green-400 text-callout">
          나
        </span>
      )}
    </div>
  );
}

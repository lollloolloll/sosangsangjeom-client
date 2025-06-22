import Image from "next/image";
import { Avatar } from "@/shared";

interface UserProfileProps {
  image?: string;
  name: string;
  index?: number;
  size?: "sm" | "md" | "lg";
}

export default function UserProfile({
  image,
  name,
  index = 0,
  size = "md",
}: UserProfileProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10.5 h-10.5",
    lg: "w-12 h-12",
  };

  const avatarSizes = {
    sm: "chatSide" as const,
    md: "chatSide" as const,
    lg: "default" as const,
  };

  return (
    <div className="flex items-center gap-2">
      {image ? (
        <Image
          src={image}
          alt={`${name || `참가자 ${index + 1}`} 썸네일`}
          width={42}
          height={42}
          className={`${sizeClasses[size]} rounded-full object-cover`}
        />
      ) : (
        <Avatar type="user" size={avatarSizes[size]} />
      )}
      <span className="text-gray-700">{name || `참가자 ${index + 1}`}</span>
    </div>
  );
}

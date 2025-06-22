import Image from "next/image";
import { Avatar } from "@/shared";

interface UserProfileProps {
  image?: string;
  name: string;
  size?: "sm" | "md" | "lg" | "chatSide";
}

export default function UserProfile({
  image,
  name,
  size = "md",
}: UserProfileProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-20 h-20",
    chatSide: "w-10.5 h-10.5",
  };

  return (
    <div className="flex items-center gap-2">
      {image ? (
        <Image
          src={image}
          alt={`${name} 썸네일`}
          width={42}
          height={42}
          className={`${sizeClasses[size]} rounded-full object-cover`}
        />
      ) : (
        <Avatar type="user" size="chatSide" />
      )}
      <span className="text-gray-700">{name}</span>
    </div>
  );
}

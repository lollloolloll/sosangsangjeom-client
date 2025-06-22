import clsx from "clsx";
import User from "@icons/20/user.svg";
import Store from "@icons/20/store.svg";
import LargeStore from "@icons/40/store.svg";

interface AvatarProps {
  type: "store" | "user";
  size: "chat" | "sm" | "md" | "lg" | "chatSide";
  isSelected?: boolean;
}

export default function Avatar({ type, size, isSelected }: AvatarProps) {
  const avatarStyles = clsx("flex items-center justify-center", {
    "max-w-20 max-h-20 rounded-2xl p-3": size === "lg",
    "max-w-12 max-h-12 rounded-full p-2": size === "md",
    "max-w-8 max-h-8 rounded-full p-[0.4rem]": size === "sm",
    "max-w-9 max-h-9 rounded-full p-[0.4rem]": size === "chat",
    "max-w-10.5 max-h-10.5 rounded-full p-[0.4rem]": size === "chatSide",

    "bg-gray-400": !isSelected,
    "bg-Chateau-Green-400": isSelected,
  });

  // 부모 div에 맞춰 아이콘 크기를 자동 조정
  const iconStyles = "w-full h-full text-gray-100";

  // type과 size에 따라 아이콘 선택
  const Icon = type === "store" ? (size === "sm" ? Store : LargeStore) : User;

  return (
    <div className={avatarStyles}>
      <Icon className={iconStyles} />
    </div>
  );
}

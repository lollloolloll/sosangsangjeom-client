import clsx from "clsx";
import User from "@icons/20/user.svg";
import Shop from "@icons/20/shop.svg";
import LargeShop from "@icons/40/shop.svg";

interface AvatarProps {
  type: "shop" | "user";
  size: "sm" | "md" | "lg";
  isSelected?: boolean;
}

export default function Avatar({ type, size, isSelected }: AvatarProps) {
  const avatarStyles = clsx(
    "flex items-center justify-center",
    {
      "w-20 h-20 rounded-2xl p-3": size === "lg",
      "w-12 h-12 rounded-lg p-2": size === "md",
      "w-8 h-8 rounded-lg p-[0.4rem]": size === "sm",

      "bg-gray-400": !isSelected,
      "bg-Chateau-Green-400": isSelected,
    }
  );

    // 부모 div에 맞춰 아이콘 크기를 자동 조정
    const iconStyles = "w-full h-full text-gray-100";

    // type과 size에 따라 아이콘 선택
    const Icon = type === "shop" ? (size === "sm" ? Shop : LargeShop) : User;

  return (
    <div className={avatarStyles}>
      <Icon className={iconStyles}/>
    </div>
  );
}

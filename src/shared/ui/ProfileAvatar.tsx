import clsx from "clsx";
import Image from "next/image";

interface IProfileAvatarProps {
  url: string;
  size?: "sm" | "md" | "lg";
  alt?: string;
  className?: string;
}

const sizeClasses = {
  sm: "w-9 h-9", // 2.25rem
  md: "w-[3.25rem] h-[3.25rem]", // 3.25rem
  lg: "w-16 h-16", // 4rem
};

export default function ProfileAvatar({
  url,
  size = "md",
  alt = "프로필 이미지",
  className,
}: IProfileAvatarProps) {
  return (
    <Image
      src={url}
      alt={alt}
      className={clsx(
        "rounded-full object-cover",
        sizeClasses[size],
        className
      )}
    />
  );
}

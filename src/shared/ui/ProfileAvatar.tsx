import clsx from "clsx";
import Image from "next/image";

interface IProfileAvatarProps {
  url: string;
  size?: "xs" | "s" | "m" | "l";
  alt?: string;
  className?: string;
}

const sizeClasses = {
  xs: "w-6", // 1.5rem
  s: "w-8", // 2rem
  m: "w-12", // 3rem
  l: "w-16", // 4rem
};

export default function ProfileAvatar({
  url,
  size = "m",
  alt = "프로필 이미지",
  className,
}: IProfileAvatarProps) {
  return (
    <div
      className={clsx(
        "relative aspect-square overflow-hidden rounded-full bg-gray-300 flex-shrink-0",
        sizeClasses[size],
        "shadow-[inset_0_0_0_1px_rgba(255,255,255,0.5)]",
        className
      )}
    >
      <Image src={url} alt={alt} fill className="object-cover" sizes="100%" />
    </div>
  );
}

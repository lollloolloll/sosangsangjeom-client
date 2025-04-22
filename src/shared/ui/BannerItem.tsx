"use client";

import { useRouter } from "next/navigation";

export interface IBannerItemProps {
  imageUrl?: string;
  link?: string;
}

export default function BannerItem({ imageUrl, link }: IBannerItemProps) {
  const router = useRouter();

  const backgroundStyle = imageUrl
    ? {
        backgroundImage: `url(${imageUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }
    : {};

  const handleClick = () => {
    if (link) router.push(link);
  };

  return (
    <div
      className="flex flex-col justify-center min-w-full h-[9.75rem] rounded-lg p-4 relative overflow-hidden"
      style={backgroundStyle}
      onClick={handleClick}
      role="button"
      tabIndex={0}
    />
  );
}

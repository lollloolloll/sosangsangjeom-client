"use client";
import Default_Thumb from "@images/collaboration_thumb.png";

export interface IBannerItemProps {
  imageUrl?: string;
  onClick: React.MouseEventHandler<HTMLDivElement>;
}

export default function BannerItem({ imageUrl, onClick }: IBannerItemProps) {
  const backgroundStyle = {
    backgroundImage: `url(${imageUrl || Default_Thumb.src})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  };

  return (
    <div
      className="flex flex-col justify-center min-w-full h-[9.75rem] rounded-lg p-4 relative overflow-hidden"
      style={backgroundStyle}
      onClick={onClick}
      role="button"
      tabIndex={0}
    />
  );
}

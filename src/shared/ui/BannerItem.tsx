"use client";
import Default_Thumb from "@images/collaboration_thumb.png";

export interface IBannerItemProps {
  imageUrl?: string;
  title?: string;
  content?: string;
  onClick: React.MouseEventHandler<HTMLDivElement>;
}

export default function BannerItem({
  imageUrl,
  title,
  content,
  onClick,
}: IBannerItemProps) {
  const backgroundStyle: React.CSSProperties = {
    backgroundSize: "cover",
    backgroundPosition: "center",
  };
  if (imageUrl) {
    backgroundStyle.backgroundImage = `url("${imageUrl}")`;
  } else if (Default_Thumb?.src) {
    backgroundStyle.backgroundImage = `url(${Default_Thumb.src})`;
  }

  return (
    <div
      className="flex flex-col justify-center min-w-full h-[9.75rem] rounded-lg p-4 relative overflow-hidden"
      style={backgroundStyle}
      onClick={onClick}
      role="button"
      tabIndex={0}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg" />
      <div className="relative z-10 text-white">
        {content && <p className="text-callout mb-2">{content}</p>}
        {title && <p className="text-title-l font-bold mb-1">{title}</p>}
      </div>
    </div>
  );
}

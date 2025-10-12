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
      className="flex flex-col justify-center min-w-full h-[9.75rem] rounded-lg p-4 relative overflow-hidden bg-gray-200"
      style={backgroundStyle}
      onClick={onClick}
      role="button"
      tabIndex={0}
    >
      <div className="relative z-10">
        {content && (
          <p className="text-callout mb-2 text-gray-500">{content}</p>
        )}
        {title && (
          <p className="text-title-l font-bold mb-1 text-black">
            {title
              ?.replace(/\\n/g, "\n")
              ?.split("\n")
              ?.map((line, idx) => (
                <span key={idx}>
                  {line}
                  <br />
                </span>
              ))}
          </p>
        )}
      </div>
    </div>
  );
}

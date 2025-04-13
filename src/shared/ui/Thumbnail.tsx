import Image from "next/image";

interface IThumbnailProps {
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
}

export default function Thumbnail({
  src,
  alt,
  width = 72,
  height = 72,
}: IThumbnailProps) {
  const sizeStyle = {
    width,
    height,
  };

  return src ? (
    <Image
      src={src}
      alt={alt || "대표이미지"}
      width={width}
      height={height}
      className="rounded-[0.25rem] object-cover"
    />
  ) : (
    <div
      className="rounded-[0.25rem] bg-gray-200 flex items-center justify-center text-sm text-gray-500"
      style={sizeStyle}
    >
      No Image
    </div>
  );
}

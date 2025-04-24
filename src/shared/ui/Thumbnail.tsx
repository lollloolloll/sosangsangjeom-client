import Image from "next/image";

interface IThumbnailProps {
  src?: string;
  alt?: string;
  fullWidth?: boolean;
  aspectRatio?: string; // e.g., "16/9", "1/1"
}

export default function Thumbnail({
  src,
  alt,
  fullWidth = false,
  aspectRatio = "16/9",
}: IThumbnailProps) {
  // aspectRatio = "16/9" → 16 / 9 = 1.777... → 100 / 1.777... ≈ 56.25%
  const paddingTop = (() => {
    if (!aspectRatio) return "56.25%";
    const [w, h] = aspectRatio.split("/").map(Number);
    if (!w || !h) return "56.25%";
    return `${(100 * h) / w}%`;
  })();

  if (!src) {
    return fullWidth ? (
      <div
        className="w-full relative bg-gray-200 flex items-center justify-center text-sm text-gray-500 rounded"
        style={{ paddingTop }}
      >
        <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
          No Image
        </div>
      </div>
    ) : (
      <div className="w-[72px] h-[72px] bg-gray-200 flex items-center justify-center text-sm text-gray-500 rounded">
        No Image
      </div>
    );
  }

  if (fullWidth) {
    return (
      <div
        className="w-full relative rounded overflow-hidden"
        style={{ paddingTop }}
      >
        <Image
          src={src}
          alt={alt || "대표이미지"}
          fill
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt || "대표이미지"}
      width={72}
      height={72}
      className="rounded object-cover"
    />
  );
}

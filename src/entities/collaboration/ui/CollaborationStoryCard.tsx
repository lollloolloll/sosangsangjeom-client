import Image from "next/image";

interface ICollaborationStoryCardProps {
  thumbnailUrl?: string | null;
  subtitle: string;
  title: string;
  onClick: () => void;
}

export default function CollaborationStoryCard({
  thumbnailUrl,
  subtitle,
  title,
  onClick,
}: ICollaborationStoryCardProps) {
  return (
    <div
      className="relative w-full max-w-xs rounded-lg overflow-hidden cursor-pointer"
      onClick={onClick}
    >
      {/* 배경 이미지 */}
      <Image
        src={thumbnailUrl || "/images/default-thumbnail.jpg"}
        alt={title}
        width={400}
        height={300}
        className="w-full h-full object-cover"
      />

      {/* 오버레이 */}
      <div className="absolute inset-0 flex flex-col justify-end p-3 bg-gradient-to-t from-black/70 via-black/30 to-transparent">
        <p className="text-xs text-gray-200">{subtitle}</p>
        <p className="text-base font-semibold text-white leading-snug">
          {title}
        </p>
      </div>
    </div>
  );
}

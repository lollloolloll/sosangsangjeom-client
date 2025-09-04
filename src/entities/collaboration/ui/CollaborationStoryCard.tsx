import Image from "next/image";
import Default_Thumb from "@images/collaboration_thumb.png";

interface ICollaborationStoryCardProps {
  thumbnailUrl?: string | null;
  subtitle: string;
  title: string;
  onClick: React.MouseEventHandler<HTMLDivElement>;
}

export default function CollaborationStoryCard({
  thumbnailUrl,
  subtitle,
  title,
  onClick,
}: ICollaborationStoryCardProps) {
  return (
    <div
      className="relative w-60 h-72 rounded-lg overflow-hidden cursor-pointer flex-shrink-0"
      onClick={onClick}
      onDragStart={(e) => e.preventDefault()}
    >
      {/* 배경 이미지 */}
      <Image
        src={thumbnailUrl || Default_Thumb}
        alt={title}
        width={400}
        height={300}
        className="w-full h-full object-cover"
      />

      {/* 오버레이 */}
      <div className="absolute inset-0 flex flex-col justify-end p-4 bg-gradient-to-t from-black/70 via-black/30 to-transparent overflow-y-auto scrollbar-hidden">
        <p className="text-body text-gray-100 mb-1">{subtitle}</p>
        <p className="text-headline font-bold text-gray-100 leading-snug">
          {title}
        </p>
      </div>
    </div>
  );
}

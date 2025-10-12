import { Thumbnail, Tag } from "@/shared";
import Default_Thumb from "@images/collaboration_thumb.png";

interface ICollaborationGalleryItemProps {
  thumbnailUrl?: string;
  title: string;
  category: string;
  region: string;
  storename: string;
  onClick: React.MouseEventHandler<HTMLDivElement>;
}

export default function CollaborationGalleryItem({
  thumbnailUrl,
  title,
  category,
  region,
  storename,
  onClick,
}: ICollaborationGalleryItemProps) {
  // Use a placeholder image if thumbnailUrl is not provided
  const imageSrc = thumbnailUrl || Default_Thumb.src;

  const extractDistrict = (address: string): string => {
    // "서울 성동구 성수이로 112,1층" -> "성동구"
    const match = address.match(/([가-힣]+구)/);
    return match ? match[1] : address;
  };

  return (
    <div
      className="flex flex-col gap-3 min-w-40 max-w-40 bg-white cursor-pointer"
      onClick={onClick}
      onDragStart={(e) => e.preventDefault()}
    >
      <Thumbnail src={imageSrc} alt={title} fullWidth className="w-40 h-40" />

      <div className="flex flex-col gap-2">
        <Tag variant="default" color="red">
          {category}
        </Tag>
        <div className="flex flex-col gap-1">
          <p className="text-callout font-bold text-gray-900 line-clamp-2">
            {title}
          </p>
          <p className="text-subheadline text-gray-700">
            {extractDistrict(region)} · {storename}
          </p>
        </div>
      </div>
    </div>
  );
}

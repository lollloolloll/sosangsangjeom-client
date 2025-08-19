import { Thumbnail, Tag } from "@/shared";

interface ICollaborationGalleryItemProps {
  thumbnailUrl?: string;
  title: string;
  category: string;
  region: string;
  storename: string;
  onClick: () => void;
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
  // TODO: Replace with a proper placeholder asset from the project
  const imageSrc = thumbnailUrl || "https://via.placeholder.com/160x160?text=No+Image";

  return (
    <div
      className="flex flex-col gap-3 min-w-40 max-w-40 bg-white cursor-pointer"
      onClick={onClick}
    >
      <Thumbnail
        src={imageSrc}
        alt={title}
        fullWidth
        className="w-40 h-40"
      />

      <div className="flex flex-col gap-2">
        <Tag variant="default" color="red">
          {category}
        </Tag>
        <div className="flex flex-col gap-1">
          <p className="text-callout font-bold text-gray-900">{title}</p>
          <p className="text-subheadline text-gray-700">
            {region} · {storename}
          </p>
        </div>
      </div>
    </div>
  );
}

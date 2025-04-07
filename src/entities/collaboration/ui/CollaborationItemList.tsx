import CollaborationItem from "@/entities/collaboration/ui/CollaborationItem";

interface CollaborationItem {
  thumbnailUrl?: string;
  title: string;
  description: string;
  category: string;
  distance: string;
  coupon?: string;
  liked: boolean;
}

interface ICollaborationItemListProps {
  items: CollaborationItem[];
  onToggleLike: (index: number) => void;
}

export default function CollaborationItemList({ items, onToggleLike }: ICollaborationItemListProps) {
  return (
    <div className="flex flex-col">
      {items.map((item, idx) => (
        <CollaborationItem
          key={idx}
          {...item}
          onLikeToggle={() => onToggleLike(idx)}
        />
      ))}
    </div>
  );
}

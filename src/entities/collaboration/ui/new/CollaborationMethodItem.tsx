import { Tag } from "@/shared";

interface ICollaborationMethodItemProps {
  method: string;
  description: string;
  tag: string;
  isSelected: boolean;
  onClick: React.MouseEventHandler<HTMLDivElement>;
}

export default function CollaborationMethodItem({
  method,
  description,
  tag,
  isSelected,
  onClick,
}: ICollaborationMethodItemProps) {
  const borderStyles = isSelected
    ? "border-Chateau-Green-400"
    : "border-gray-100";

  return (
    <div
      className={`w-full flex flex-col p-4 gap-3 bg-gray-100 rounded-lg  border-[3px] ${borderStyles}`}
      onClick={onClick}
    >
      <div className="flex flex-col gap-1">
        <p className="text-headline font-bold">{method}</p>
        <p className="text-callout text-gray-700">{description}</p>
      </div>
      <Tag variant="default" color="green">
        {tag}
      </Tag>
    </div>
  );
}

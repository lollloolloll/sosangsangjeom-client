import { Tag } from "@/shared";

interface ICollaborationMethodItemProps {
  method: string;
  description: string;
  tag: string;
  onClick: React.MouseEventHandler<HTMLDivElement>;
}

export default function CollaborationMethodItem({
  method,
  description,
  tag,
  onClick,
}: ICollaborationMethodItemProps) {
  return (
    <div
      className="w-full flex flex-col p-4 gap-3 bg-gray-100 rounded-lg"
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

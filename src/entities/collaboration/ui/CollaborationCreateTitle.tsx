interface CollaborationCreateTitleProps {
  title: string;
}

export default function CollaborationCreateTitle({
  title,
}: CollaborationCreateTitleProps) {
  return (
    <p className="w-full py-4 text-title font-bold text-gray-900">{title}</p>
  );
}

interface CollaborationCreateTitleProps {
  title: string;
}

export default function CollaborationCreateTitle({
  title,
}: CollaborationCreateTitleProps) {
  return <p className="w-full py-5 text-title text-gray-900">{title}</p>;
}

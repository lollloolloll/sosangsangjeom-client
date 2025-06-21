interface ICollaborationNoticeItemProps {
  number: number;
  message: string;
}

export default function CollaborationNoticeItem({
  number,
  message,
}: ICollaborationNoticeItemProps) {
  return (
    <div className="flex items-start gap-4">
      <div className="min-w-7 min-h-7 rounded-full bg-gray-300 flex items-center justify-center text-gray-500 text-callout font-bold">
        {number}
      </div>
      <p className="text-body text-gray-700 break-keep whitespace-pre-line">
        {message}
      </p>
    </div>
  );
}

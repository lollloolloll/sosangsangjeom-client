import Image from 'next/image';

export interface ParticipantAvatarsProps {
  thumbnailUrls: string[];
  totalCount: number;
  maxVisible?: number;
}

export default function ParticipantAvatars({
  thumbnailUrls,
  totalCount,
  maxVisible = 3,
}: ParticipantAvatarsProps) {
  const visibleThumbnails = thumbnailUrls.slice(0, maxVisible);

  return (
    <div className="flex items-center gap-1 ">
      {thumbnailUrls.length > 0 && (
        <div className="flex -space-x-2 mr-1">
          {visibleThumbnails.map((url, index) => (
            <Image
              key={`participant-thumb-${index}`}
              src={url}
              alt=""
              height={24}
              width={24}
              className="min-w-6 h-6 rounded-full object-cover border-2 border-white"
              style={{ zIndex: visibleThumbnails.length - index }} // 첫 번째 이미지의 z-index가 가장 높게 설정
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.classList.add('bg-gray-300');
                target.src = '';
              }}
            />
          ))}
          {thumbnailUrls.length > 0 && (
            <p className="w-6 h-6 flex items-center justify-center text-callout text-gray-700 pl-6">
               +{totalCount - maxVisible}
               <span>명</span>
            </p>
          )}
        </div>
      )}
    </div>
  );
}

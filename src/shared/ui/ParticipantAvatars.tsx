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
        <div className="flex items-center">
          <div className="flex -space-x-2">
            {visibleThumbnails.map((url, index) => (
              <Image
                key={`participant-thumb-${index}`}
                src={url}
                alt=""
                height={18}
                width={18}
                className="min-w-6 h-6 rounded-full object-cover border-2 border-white"
                style={{ zIndex: visibleThumbnails.length - index }} // 첫 번째 이미지의 z-index가 가장 높게 설정
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.classList.add('bg-gray-300');
                  target.src = '';
                }}
              />
            ))}
          </div>
          {thumbnailUrls.length > 0 && totalCount > maxVisible && (
            <p className="ml-1 text-callout text-gray-700">
              +{totalCount - maxVisible}
              <span>명</span>
            </p>
          )}
        </div>
      )}
    </div>
  );
}

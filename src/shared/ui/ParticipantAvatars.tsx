import Image from "next/image";
import DefaultUserThumb from "@icons/24/userThumb.svg";

export interface ParticipantAvatarsProps {
  thumbnailUrls: (string | null | undefined)[];
  totalCount: number;
  maxVisible?: number;
}

export default function ParticipantAvatars({
  thumbnailUrls,
  totalCount,
  maxVisible = 3,
}: ParticipantAvatarsProps) {
  const visibleThumbnails = thumbnailUrls.slice(0, maxVisible);
  const visibleCount = visibleThumbnails.length;

  if (visibleThumbnails.length === 0) {
    return null;
  }

  return (
    <div className="flex items-center">
      <div className="flex -space-x-2">
        {visibleThumbnails.map((url, index) => (
          <div
            key={`participant-thumb-${index}`}
            className="relative w-6 h-6 rounded-full border border-white shadow-sm overflow-hidden"
            style={{ zIndex: visibleThumbnails.length - index }}
          >
            {url ? (
              <Image
                src={url}
                alt={`참여자 썸네일 ${index + 1}`}
                fill
                className="object-cover"
                sizes="24px"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-300">
                <DefaultUserThumb
                  alt="기본 사용자 아바타"
                  className="w-auto h-auto object-cover"
                  aria-label={`기본 사용자 아바타 ${index + 1}`}
                />
              </div>
            )}
          </div>
        ))}
      </div>
      {totalCount > visibleCount && (
        <span className="ml-2 text-sm text-gray-700">
          +{totalCount - visibleCount}명
        </span>
      )}
    </div>
  );
}

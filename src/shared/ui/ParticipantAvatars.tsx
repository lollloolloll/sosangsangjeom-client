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
  const countToShow = Math.min(totalCount, maxVisible);
  const hiddenCount = totalCount - countToShow;

  if (totalCount === 0) {
    return null;
  }

  return (
    <div className="flex items-center">
      <div className="flex -space-x-2">
        {Array.from({ length: countToShow }).map((_, index) => {
          const url = thumbnailUrls[index];

          return (
            <div
              key={`participant-thumb-${index}`}
              className="relative w-6 h-6 rounded-full border border-white overflow-hidden"
              style={{ zIndex: countToShow - index }}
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
          );
        })}
      </div>
      {hiddenCount > 0 && (
        <span className="ml-2 text-sm text-gray-700">+{hiddenCount}명</span>
      )}
    </div>
  );
}

import Image from "next/image";
import DefaultUserThumb from "@icons/16/userThumb.svg";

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

  return (
    <div className="flex items-center">
      {visibleThumbnails.length > 0 && (
        <div className="flex items-center">
          <div className="flex -space-x-2">
            {visibleThumbnails.map((url, index) => (
              <div
                key={`participant-thumb-${index}`}
                className={`
                  relative flex justify-center items-center 
                  w-[1.5rem] h-[1.5rem]                      
                  rounded-full border border-white shadow-sm overflow-hidden
                `}
                style={{ zIndex: visibleThumbnails.length - index }}
              >
                {url ? (
                  <Image
                    src={url}
                    alt={`참여자 썸네일 ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="1.5rem"
                  />
                ) : (
                  <DefaultUserThumb width="80%" height="80%" />
                )}
              </div>
            ))}
          </div>
          {totalCount > visibleCount && (
            <p className="ml-1 text-callout text-gray-700">
              +{totalCount - visibleCount}
              <span>명</span>
            </p>
          )}
        </div>
      )}
    </div>
  );
}

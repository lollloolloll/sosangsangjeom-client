import Image from "next/image";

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
    <div className="flex items-center">
      {thumbnailUrls.length > 0 && (
        <div className="flex items-center">
          <div className="flex -space-x-2">
            {visibleThumbnails.map((url, index) => (
              <div
                key={`participant-thumb-${index}`}
                className={`
                 relative rounded-full border border-white shadow-sm overflow-hidden
                 ${
                   index === 0
                     ? "w-[1.375rem] h-[1.375rem]"
                     : "w-[1.25rem] h-[1.25rem]"
                 }
               `}
                //  z-index를 부모에 적용하여 겹치는 순서 제어
                style={{ zIndex: visibleThumbnails.length - index }}
              >
                <Image
                  src={url}
                  alt={`Participant ${index + 1}`}
                  fill
                  className="object-cover"
                  // 이미지 최적화를 위해 sizes 명시 (선택사항이지만 권장)
                  sizes={index === 0 ? "1.375rem" : "1.25rem"}
                  onError={(e) => {
                    // 에러 발생 시 부모 배경을 회색으로 처리
                    const parent = e.currentTarget.parentElement;
                    if (parent) {
                      parent.classList.add("bg-gray-200");
                    }
                    // 이미지 태그 자체는 숨김
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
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

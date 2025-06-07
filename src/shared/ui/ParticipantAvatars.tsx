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
    <div className="flex items-center gap-1 ">
      {thumbnailUrls.length > 0 && (
        <div className="flex items-center">
          <div className="flex -space-x-2">
            {visibleThumbnails.map((url, index) => (
              <Image
                key={`participant-thumb-${index}`}
                src={url}
                alt=""
                height={index === 0 ? 20 : 18}
                width={index === 0 ? 20 : 18}
                className={`rounded-full object-cover border-[0.5px] border-white ${
                  index === 0 ? "w-[20] h-[20]" : "w-[18] h-[18]"
                }`}
                style={{
                  zIndex: visibleThumbnails.length - index,
                  boxShadow: "1px 0px 2px rgba(0,0,0,0.15)",
                  background:
                    index === 0
                      ? `lightgray -18.778px -6.332px / 300.637% 300.637% no-repeat`
                      : `url(${url}) lightgray 50% / cover no-repeat, #FFF`,
                }} // 첫 번째 이미지의 z-index가 가장 높게 설정
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.classList.add("bg-gray-300");
                  target.src = "";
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

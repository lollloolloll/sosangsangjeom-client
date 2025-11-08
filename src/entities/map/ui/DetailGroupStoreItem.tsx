import { Thumbnail, copyToClipboard } from "@/shared";
import DefaultThumb from "@images/store_group_thumb.png";

interface IDetailGroupStoreItem {
  thumbnailUrl: string | null;
  title: string;
  region: string | null;
  storeGroupCount: number;
  collaboCount: number;

  onClick: () => void;
}

export default function DetailGroupStoreItem({
  thumbnailUrl,
  title,
  region,
  storeGroupCount,
  collaboCount,
  onClick,
}: IDetailGroupStoreItem) {
  return (
    <div
      className="w-[24rem] rounded-2xl border-gray-300 bg-white p-4 cursor-pointer"
      onClick={onClick}
    >
      <div className="w-full flex items-center gap-4">
        <Thumbnail
          src={thumbnailUrl || DefaultThumb.src}
          alt={title}
          aspectRatio="1/1"
          className="w-[4.5rem] h-[4.5rem] rounded-[4.8px]"
        />

        <div className="w-full flex flex-col gap-1 py-2">
          <p className="text-body font-bold text-gray-900">{title}</p>
          {region && (
            <div className="flex items-center gap-1">
              <p className="text-callout text-gray-700">{region}</p>
              <span
                className="text-callout text-gray-500 underline cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  copyToClipboard(region);
                }}
              >
                복사
              </span>
            </div>
          )}
          <div className="flex items-center gap-2 text-footnote text-gray-500">
            <span>상점 {storeGroupCount}개</span>
            <span>·</span>
            <span>콜라보 {collaboCount}개</span>
          </div>
        </div>
      </div>
    </div>
  );
}

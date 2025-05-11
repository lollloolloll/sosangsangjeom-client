import { useRouter } from "next/navigation";
import { Chip } from "@/shared";

interface IRecentSearchesProps {
  keywords: string[];
  onClose: React.MouseEventHandler<HTMLSpanElement>;
  onClearAll: () => void;
}

export default function RecentSearches({
  keywords,
  onClose,
  onClearAll,
}: IRecentSearchesProps) {
  const router = useRouter();

  const handleChipClick = (keyword: string) => {
    router.push(`/map/search/${encodeURIComponent(keyword)}`);
  };

  return (
    <div className="w-full flex flex-col py-2 gap-3 px-4 bg-gray-100">
      <div className="flex justify-between items-center py-3">
        <p className="text-title font-bold text-gray-900">최근 검색어</p>
        <button onClick={onClearAll} className="text-subheadline text-gray-700">
          전체 삭제
        </button>
      </div>

      <div className="flex flex-row gap-1 overflow-y-scroll scrollbar-hidden">
        {keywords.map((keyword) => (
          <Chip
            key={keyword}
            close={true}
            onClick={() => handleChipClick(keyword)}
            onCloseClick={onClose}
            isSelected={false}
          >
            {keyword}
          </Chip>
        ))}
      </div>
    </div>
  );
}

import { useRouter } from "next/navigation";
import { Chip } from "@/shared";

// ReturnType 유틸리티 타입을 사용하기 위해 추가
type AppRouterInstance = ReturnType<typeof useRouter>;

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
  // 1. 타입을 직접 추론하여 사용합니다. `any`도 없고, import 에러도 없습니다.
  let router: AppRouterInstance | null = null;

  try {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    router = useRouter();
  } catch {
    // 2. (error)를 완전히 제거하여 `no-unused-vars` 에러를 해결합니다.
    // Storybook 환경에서는 router가 없을 수 있음
    console.log("Router not available in Storybook environment");
  }

  const handleChipClick = (keyword: string) => {
    if (router) {
      router.push(`/map/search/${encodeURIComponent(keyword)}`);
    } else {
      // Storybook 환경에서는 콘솔에 로그 출력
      console.log(
        `Would navigate to: /map/search/${encodeURIComponent(keyword)}`
      );
    }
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

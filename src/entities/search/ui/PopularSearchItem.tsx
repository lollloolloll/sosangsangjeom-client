// PopularSearchItem.tsx

import clsx from "clsx";
import UpIcon from "@icons/popularSearchItem_ triangle.svg";
import { useRouter } from "next/navigation";
// ReturnType 유틸리티 타입을 사용하기 위해 추가
// 혹은 더 정확하게는 아래와 같이 할 수 있습니다.

// AppRouterInstance 타입을 직접 가져오는 대신, useRouter의 반환 타입을 사용합니다.
type AppRouterInstance = ReturnType<typeof useRouter>;

interface IPopularSearchItemProps {
  rank: number;
  keyword: string;
  diff?: number;
  isNew?: boolean;
}

export default function PopularSearchItem({
  rank,
  keyword,
  diff,
  isNew,
}: IPopularSearchItemProps) {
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
    <button
      onClick={() => handleChipClick(keyword)}
      className="w-full flex justify-between items-center px-2 py-3 text-left"
    >
      <div className="flex flex-row justify-start items-center gap-3">
        <span
          className={clsx("w-5 text-sm font-bold", {
            "text-Chateau-Green-400": rank <= 3,
            "text-gray-500": rank > 3,
          })}
        >
          {rank}
        </span>
        <span className="truncate text-body text-gray-700">{keyword}</span>
      </div>

      <div>
        {isNew ? (
          <span className="text-footnote text-Chateau-Green-400">NEW</span>
        ) : diff !== undefined && diff > 0 ? (
          <div className="flex items-center gap-[0.125rem]">
            <UpIcon />
            <span className="text-footnote text-gray-700">{diff}</span>
          </div>
        ) : null}
      </div>
    </button>
  );
}

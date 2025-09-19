import clsx from "clsx";
import UpIcon from "@icons/popularSearchItem_ triangle.svg";
import { useRouter } from "next/navigation";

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
  let router: any = null;

  try {
    router = useRouter();
  } catch (error) {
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

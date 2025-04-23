import clsx from "clsx";

interface IPopularSearchItemProps {
  rank: number;
  keyword: string;
  diff?: number;
  isNew?: boolean;
  onClick: () => void;
}

export default function PopularSearchItem({
  rank,
  keyword,
  diff,
  isNew,
  onClick,
}: IPopularSearchItemProps) {
  return (
    <button
      onClick={onClick}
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
          <span className="text-footnote text-gray-700">{diff}</span>
        ) : null}
      </div>
    </button>
  );
}

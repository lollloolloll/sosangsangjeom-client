import { useEffect, useState } from "react";
import PopularSearchItem from "./PopularSearchItem";
import { getPopularKeywords } from "../api/searchApi";

interface PopularKeywordItem {
  rank: number;
  keyword: string;
  diff?: number;
  isNew?: boolean;
}

interface PopularSearchesProps {
  username: string;
  onClick: () => void;
}

export default function PopularSearches({
  username,
  onClick,
}: PopularSearchesProps) {
  const [items, setItems] = useState<PopularKeywordItem[]>([]);

  useEffect(() => {
    const fetch = async () => {
      const res = await getPopularKeywords();
      setItems(res.data);
    };

    fetch();
  }, []);

  return (
    <div className="w-full flex flex-col py-3 gap-3 px-4 bg-gray-100">
      <p className="py-1 text-title font-bold text-gray-900">
        <span>{username}</span>님 이런 콜라보 어때요?
      </p>

      <ul className="space-y-1">
        {items.map((item) => (
          <PopularSearchItem
            key={item.rank}
            rank={item.rank}
            keyword={item.keyword}
            diff={item?.diff}
            isNew={item?.isNew}
            onClick={onClick}
          />
        ))}
      </ul>
    </div>
  );
}

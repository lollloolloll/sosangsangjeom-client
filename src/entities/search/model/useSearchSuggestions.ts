import { useEffect, useState } from "react";
import { getSearchSuggestions } from "../api/searchApi";

export const useSearchSuggestions = (keyword: string) => {
  const [suggestions, setSuggestions] = useState<string[]>([]);

  useEffect(() => {
    if (!keyword.trim()) return setSuggestions([]);

    const timer = setTimeout(async () => {
      try {
        const res = await getSearchSuggestions(keyword);
        setSuggestions(res.data);
      } catch (e) {
        console.error("검색어 자동완성 실패", e);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [keyword]);

  return suggestions;
};

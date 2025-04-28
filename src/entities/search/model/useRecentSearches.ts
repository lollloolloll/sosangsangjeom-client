import { useEffect, useState } from "react";

const STORAGE_KEY = "recentSearches";
const MAX_ITEMS = 10;

/**
 * 최근 검색한 검색 목록을 localStorage에 저장하고 관리하는 커스텀 훅
 *
 * - 최근 검색한 검색 리스트 불러오기
 * - 새로운 검색어 추가하기 (중복 제거 + 최신순 정렬)
 * - 개별 삭제
 * - 전체 삭제
 */
export const useRecentSearches = () => {
  const [searches, setSearches] = useState<string[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setSearches(JSON.parse(stored));
      }
    } catch (err) {
      console.error("최근 검색어 불러오기 실패:", err);
    }
  }, []);

  const addSearch = (keyword: string) => {
    if (!keyword.trim()) return;

    const updated = [keyword, ...searches.filter((k) => k !== keyword)].slice(
      0,
      MAX_ITEMS
    );
    setSearches(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const removeSearch = (keyword: string) => {
    const updated = searches.filter((k) => k !== keyword);
    setSearches(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const clearSearches = () => {
    setSearches([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  return { searches, addSearch, removeSearch, clearSearches };
};

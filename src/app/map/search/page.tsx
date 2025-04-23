"use client";

import { useRouter } from "next/navigation";
import SearchingKeywordList from "@/views/search/SearchingKeywordList";
import {
  PopularSearches,
  RecentSearches,
  RecentViewedStores,
  useRecentSearches,
  useRecentViewedStores,
  useSearchSuggestions,
  useSearchStore,
} from "@/entities/search";

export default function MapSearchPage() {
  const router = useRouter();
  const keyword = useSearchStore((s) => s.keyword);

  const { searches, removeSearch, clearSearches } = useRecentSearches();
  const { stores, clearStores } = useRecentViewedStores();
  const suggestions = useSearchSuggestions(keyword);

  const handleSelect = (keyword: string) => {
    router.push(`/map/search/${encodeURIComponent(keyword)}`);
  };

  return (
    <>
      {keyword.length > 0 ? (
        <div className="h-screen bg-gray-100">
          <SearchingKeywordList
            keyword={keyword}
            suggestions={suggestions}
            onSelect={handleSelect}
          />
        </div>
      ) : (
        <div className="flex flex-col gap-1">
          {searches.length > 0 && (
            <RecentSearches
              keywords={searches}
              onClick={() => {}}
              onClose={(e) =>
                removeSearch(e.currentTarget.parentElement?.textContent || "")
              }
              onClearAll={clearSearches}
            />
          )}
          {stores.length > 0 && (
            <RecentViewedStores
              stores={stores}
              onClick={() => {}}
              onClearAll={clearStores}
            />
          )}
          <PopularSearches
            username="길동"
            onClick={() => console.log("검색어 클릭")}
          />
        </div>
      )}
    </>
  );
}

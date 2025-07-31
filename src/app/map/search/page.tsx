"use client";

import { useRouter } from "next/navigation";
import { SearchSuggestionsView } from "@/views/search";
import {
  PopularSearches,
  RecentSearches,
  RecentViewedStores,
  useRecentSearches,
  useRecentViewedStores,
  useSearchSuggestions,
  searchStore,
} from "@/entities/search";
import Header from "@/widgets/header/ui/Header";
import { useEffect } from "react";

export default function MapSearchPage() {
  const router = useRouter();
  const searchTerm = searchStore((s) => s.searchTerm);
  const setSearchTerm = searchStore((s) => s.setSearchTerm);

  const { searches, addSearch, removeSearch, clearSearches } =
    useRecentSearches();
  const { stores, clearStores } = useRecentViewedStores();
  const suggestions = useSearchSuggestions(searchTerm);

  const handleSelect = (searchTerm: string) => {
    router.push(`/map/search/${encodeURIComponent(searchTerm)}`);
  };

  useEffect(() => setSearchTerm(""), [setSearchTerm]);

  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === "Enter") {
      if (!searchTerm.trim()) return;
      addSearch(searchTerm); // 최근 검색어에 추가
      router.push(`/map/search/${encodeURIComponent(searchTerm)}`);
    }
  };

  return (
    <>
      <Header
        variant="search"
        searchValue={searchTerm}
        placeholder="상점명, 지역으로 검색하세요"
        isGray={true}
        className="bg-gray-100 px-4 pt-2"
        onKeyDown={handleKeyDown}
        onChangeSearch={(e) => {
          setSearchTerm(e);
        }}
        onCloseClick={() => {
          router.push("/map");
        }}
      />
      {searchTerm.length > 0 ? (
        <div className="h-screen bg-gray-100">
          <SearchSuggestionsView
            keyword={searchTerm}
            suggestions={suggestions}
            onSelect={handleSelect}
          />
        </div>
      ) : (
        <div className="flex flex-col gap-1 pb-20">
          {searches.length > 0 && (
            <RecentSearches
              keywords={searches}
              onClose={(e) =>
                removeSearch(e.currentTarget.parentElement?.textContent || "")
              }
              onClearAll={clearSearches}
            />
          )}
          {stores.length > 0 && (
            <RecentViewedStores stores={stores} onClearAll={clearStores} />
          )}
          <PopularSearches username="길동" />
        </div>
      )}
    </>
  );
}

"use client";

import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import Header from "@/widgets/header/ui/Header";
import { useRecentSearches, useSearchStore } from "@/entities/search";

export default function SearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  const keyword = useSearchStore((s) => s.keyword);
  const setKeyword = useSearchStore((s) => s.setKeyword);
  const { addSearch } = useRecentSearches();

  useEffect(() => setKeyword(""), []);

  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === "Enter") {
      if (!keyword.trim()) return;
      addSearch(keyword); // 최근 검색어에 추가
      router.push(`/map/search/${encodeURIComponent(keyword)}`);
    }
  };

  return (
    <div className="flex flex-col h-screen">
      <Header
        variant="search"
        searchValue={keyword}
        placeholder="지역, 업종으로 검색하세요"
        isGray={true}
        className="bg-gray-100 px-4 pt-2"
        onKeyDown={handleKeyDown}
        onChangeSearch={(e) => {
          setKeyword(e);
        }}
        onCloseClick={() => {
          router.push("/map");
        }}
      />
      <div className="flex-1 overflow-auto">{children}</div>
    </div>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { Button, Chip } from "@/shared";

interface SearchEmptyViewProps {
  keyword: string;
  suggestions?: string[];
}

export default function SearchEmptyView({
  keyword,
  suggestions = [],
}: SearchEmptyViewProps) {
  const router = useRouter();

  const handleClick = (word: string) => {
    router.push(`/map/search/${encodeURIComponent(word)}`);
  };

  return (
    <div className="flex flex-col h-full items-center justify-center px-4 py-3 text-center bg-gray-100">
      {/* 메시지 */}
      <p className="text-body text-gray-700 mb-1">
        <span>앗!</span>{" "}
        <span className="text-Chateau-Green-400 font-bold">{keyword}</span>
        <span> 에 대한 검색 결과가 없어요</span>
      </p>
      <p className="text-subheadline text-gray-500 mb-8">
        다른 키워드로 검색해보세요
      </p>

      {/* 추천 키워드 */}
      {suggestions.length > 0 && (
        <div className="flex items-center gap-1">
          {suggestions.map((word) => (
            <Chip key={word} onClick={() => handleClick(word)}>
              {word}
            </Chip>
          ))}
        </div>
      )}

      {/* 하단 고정 지도보기 버튼 */}
      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-30">
        <Button
          variant="primary"
          size="md"
          isRounded
          onClick={() => {
            router.push("/map");
          }}
          className="!max-w-fit"
        >
          지도 보기
        </Button>
      </div>
    </div>
  );
}

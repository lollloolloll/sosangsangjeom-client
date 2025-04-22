import { GetPopularKeywordResponse } from "@/entities/search";

const mockPopularKeywords = Array.from({ length: 10 }, (_, i) => ({
  rank: i + 1,
  keyword: `인기 검색어 ${i + 1} 상점 협업 콜라보`,
  diff: Math.floor(Math.random() * 5) - 2, // -2 ~ +2 변동
}));

export const mockGetPopularKeywords = (): GetPopularKeywordResponse => {
  return {
    data: mockPopularKeywords,
    resultCode: 999999,
    message: "인기 검색어를 성공적으로 조회했습니다.",
  };
};

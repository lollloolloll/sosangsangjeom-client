// import axios from "axios";
import {
  GetPopularKeywordResponse,
  GetSearchSuggestionsResponse,
} from "../types";
import { mockGetPopularKeywords } from "@/mocks/searchMock";

/**
 * 인기 검색어 조회
 * GET: /search/popular
 * 임시로 작성된 api입니다. 추후 수정 필요 *****
 */
export const getPopularKeywords =
  async (): Promise<GetPopularKeywordResponse> => {
    // const response = await axios.get<GetPopularKeywordResponse>("/search/popular");
    // return response.data;

    return mockGetPopularKeywords();
  };

/**
 * 실시간 검색어 자동완성
 * GET: /search/suggestions?keyword
 * 임시로 작성된 api입니다. 추후 수정 필요 *****
 */
export const getSearchSuggestions = async (
  keyword: string
): Promise<GetSearchSuggestionsResponse> => {
  // const response = await axios.get<GetSearchSuggestionsResponse>(
  //   "/search/suggestions",
  //   { params: { keyword } }
  // );
  // return response.data;

  return {
    data: [
      "협업 어쩌구1",
      "상점 어쩌구1",
      "협업 어쩌구2",
      "상점 어쩌구2",
      "협업 어쩌구3",
      "상점 어쩌구3",
      "협업 어쩌구4",
      "상점 어쩌구4",
      "협업 어쩌구5",
      "상점 어쩌구5",
      "협업 어쩌구6",
      "상점 어쩌구6",
      "협업 어쩌구7",
      "상점 어쩌구7",
      "협업 어쩌구8",
      "상점 어쩌구8",
    ].filter((w) => w.includes(keyword)),
    resultCode: 999999,
    message: "성공적으로 검색어 추천을 가져왔습니다.",
  };
};

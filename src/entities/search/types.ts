export interface PopularKeyword {
  rank: number;
  keyword: string;
  diff: number; // 전일 대비 순위 변화 (±값)
}

/**
 * GET: /search/popular
 * 임시로 작성된 type입니다. 추후 수정 필요 *****
 */
export interface GetPopularKeywordResponse {
  data: PopularKeyword[];
  resultCode: number;
  message: string;
}

export interface GetSearchSuggestionsResponse {
  data: string[];
  resultCode: number;
  message: string;
}

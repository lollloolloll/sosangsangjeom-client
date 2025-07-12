"use client";

import { useState, useRef, useCallback, useEffect } from "react";

interface UseInfiniteScrollParams<T> {
  fetchFn: (
    page: number,
    take: number
  ) => Promise<{
    items: T[]; // 새로 불러온 데이터 목록
    totalPage: number; // 전체 페이지 수 (페이지 끝 확인용)
  }>;
  initialPage?: number; // 시작 페이지 (기본값: 1)
  take?: number; // 한 번에 가져올 아이템 수 (기본값: 10)
}

/**
 * 공통 무한 스크롤 훅
 * - 마지막 요소가 화면에 보이면 fetchFn을 호출해 다음 페이지 데이터를 불러옵니다.
 * - IntersectionObserver + scroll container 기준으로 작동합니다.
 */
export const useInfiniteScroll = <T>({
  fetchFn,
  initialPage = 1,
  take = 10,
}: UseInfiniteScrollParams<T>) => {
  const [data, setData] = useState<T[]>([]); // 전체 데이터를 누적 저장
  const [page, setPage] = useState(initialPage); // 현재 페이지 번호
  const [isLoading, setIsLoading] = useState(false); // 로딩 중 여부
  const [hasMore, setHasMore] = useState(true); // 더 불러올 페이지가 있는지 여부
  const [isFetched, setIsFetched] = useState(false); // 최소 한 번 fetch가 성공적으로 끝났는지 여부

  const observerRef = useRef<IntersectionObserver | null>(null); // observer 인스턴스 저장
  const triggerRef = useRef<HTMLDivElement | null>(null); // 하단 감지용 요소 (마지막 div)
  const scrollContainerRef = useRef<HTMLDivElement | null>(null); // 스크롤이 발생하는 영역의 ref

  /**
   * 다음 페이지 데이터를 불러오는 함수
   * - 중복 로딩 방지를 위해 isLoading 체크
   * - 마지막 페이지 도달 여부를 hasMore로 판단
   */
  const loadMore = useCallback(async () => {
    if (isLoading || !hasMore) return;

    setIsLoading(true);
    try {
      const { items, totalPage } = await fetchFn(page, take);

      // 불러온 데이터를 기존 목록에 추가
      setData((prev) => [...prev, ...items]);

      // 다음 페이지로 이동
      setPage((prev) => prev + 1);

      // 현재 페이지가 마지막이면 hasMore = false로 설정
      setHasMore(page < totalPage);

      if (!isFetched) setIsFetched(true);
    } catch (err) {
      console.error("무한스크롤 데이터 불러오기 실패", err);
    } finally {
      setIsLoading(false);
    }
  }, [page, take, fetchFn, isLoading, hasMore, isFetched]);

  /**
   * IntersectionObserver 설정
   * - triggerRef가 스크롤 컨테이너 안에 보이면 loadMore 실행
   */
  useEffect(() => {
    // 기존 observer 제거 (중복 감지 방지)
    if (observerRef.current) observerRef.current.disconnect();

    // 새 observer 생성
    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore) {
          loadMore();
        }
      },
      {
        root: scrollContainerRef.current, // 스크롤 영역 기준
        rootMargin: "0px",
        threshold: 1.0, // 100% 화면에 보여야 감지
      }
    );

    // 감지할 요소가 존재하면 관찰 시작
    if (triggerRef.current) {
      observerRef.current.observe(triggerRef.current);
    }
  }, [loadMore, hasMore]);

  /**
   * 반환값:
   * - data: 누적된 전체 데이터
   * - isLoading: 로딩 중 여부
   * - triggerRef: 하단 트리거 요소
   * - scrollContainerRef: 스크롤 컨테이너 (FloatingSheet에 연결)
   */
  return {
    data,
    isLoading,
    isFetched,
    triggerRef,
    scrollContainerRef,
  };
};

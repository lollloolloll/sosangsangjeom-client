"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  StoreOverviewTab,
  StoreCollaborationTab,
  StoreReviewTab,
  StoreRecommendedTab,
} from "@/views/store";
import Header from "@/widgets/header/ui/Header";
import {
  getStoreLikes,
  GetStoreUniqueData,
  postStoreLikes,
  useStoreDetailStore,
} from "@/entities/store";
import {
  // Button,
  FavoriteButton,
  Thumbnail,
  TabList,
  getShortAddress,
  mobileCtaPadding,
} from "@/shared";

interface Props {
  initialData: GetStoreUniqueData;
}

export default function StoreDetailPage({ initialData }: Props) {
  const router = useRouter();
  const { storeId } = useParams();

  const [selectedTab, setSelectedTab] = useState(0); // 탭 인덱스
  const [isScrolled, setIsScrolled] = useState(false); // 스크롤 여부 - 헤더 변경을 위함
  const [isLiked, setIsLiked] = useState(false); // 상점 좋아요 여부
  const nameRef = useRef<HTMLDivElement>(null);

  const {
    store,
    setStore,
    clearStore,
    clearAgreements,
    clearReviews,
    clearRecommendedStores,
  } = useStoreDetailStore();

  // store가 없거나, 다른 상점으로 이동한 경우 초기화 후 설정
  useEffect(() => {
    if (!store || store.id !== Number(storeId)) {
      clearStore();
      clearAgreements();
      clearReviews();
      clearRecommendedStores();
      setStore(initialData);
    }
  }, [
    storeId,
    initialData,
    store,
    clearStore,
    clearAgreements,
    clearReviews,
    clearRecommendedStores,
    setStore,
  ]);

  // 상점 좋아요 여부 판단
  useEffect(() => {
    const fetchUserLikes = async () => {
      const res = await getStoreLikes();
      const likedStoreIds = res.data.map((item) => item.storeId);
      setIsLiked(likedStoreIds.includes(Number(storeId)));
    };

    fetchUserLikes();
  }, [storeId]);

  // Scroll 감지
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsScrolled(!entry.isIntersecting); // 이름이 안보이면 true
      },
      { threshold: 0.1 }
    );

    if (nameRef.current) observer.observe(nameRef.current);

    return () => observer.disconnect();
  }, []);

  if (!store) return null;

  // 상점 좋아요 버튼 클릭 이벤트
  const handleToggleLike = async () => {
    try {
      if (isLiked) {
        // Assuming postStoreLikes handles unliking if already liked
        // The API design is a bit ambiguous here, but following the instruction to use postStoreLikes for both.
        await postStoreLikes({ storeId: Number(storeId) });
        setStore({
          ...store,
          _count: {
            ...store._count,
            storeLike: store._count.storeLike - 1,
          },
        });
        setIsLiked(false);
      } else {
        await postStoreLikes({ storeId: Number(storeId) });
        setStore({
          ...store,
          _count: {
            ...store._count,
            storeLike: store._count.storeLike + 1,
          },
        });
        setIsLiked(true);
      }
    } catch (err) {
      console.error("좋아요 토글 실패", err);
    }
  };

  // 주소 정리
  const shortAddress = getShortAddress(store.address);

  return (
    <div
      className={`h-screen flex flex-col w-full bg-gray-100 ${mobileCtaPadding}`}
    >
      {/* 헤더 (이미지 위로 겹치게) */}
      <div className="relative z-30">
        <Header
          variant="storeDetail"
          storeName={isScrolled ? store.name : ""}
          className="px-2 absolute top-0 inset-x-0"
          isLiked={isLiked}
          onBackClick={() => router.back()}
          onHeartClick={handleToggleLike}
          onShareClick={() => {}}
        />
      </div>
      <div className="flex-1 overflow-auto scrollbar-hidden">
        {/* 상단 이미지 */}
        <div className="w-full mx-auto overflow-x-auto scrollbar-hidden">
          {store.images.length > 0 ? (
            <div className="flex gap-2 w-full h-full">
              {store.images.map((image, idx) => (
                <div key={idx} className="flex-shrink-0 w-full">
                  <Thumbnail
                    src={image}
                    alt={`${store.name} 이미지 ${idx + 1}`}
                    fullWidth
                    aspectRatio="16/9"
                  />
                </div>
              ))}
            </div>
          ) : (
            // 이미지가 없을 경우 공간 유지
            <Thumbnail
              src={store.thumbnail}
              alt={`${store.name} 이미지`}
              fullWidth
              aspectRatio="16/9"
            />
          )}
        </div>

        {/* 대표 정보 */}
        <div
          ref={nameRef}
          className="flex flex-col gap-1 px-4 py-3 border-b-[0.25rem] border-gray-200"
        >
          <div className="flex flex-row justify-between py-1">
            <p className="text-title font-bold text-gray-900">{store.name}</p>
            {/* 상점 좋아요 */}
            <FavoriteButton
              isSelected={isLiked}
              onToggle={handleToggleLike}
              showCount
              count={store._count.storeLike}
            />
          </div>
          <p className="text-callout text-gray-700">
            {shortAddress}
            {store.infoStoreType[0] && (
              <>
                {" · "}
                {store.infoStoreType[0]?.value}
              </>
            )}
            {store.infoStoreCategory[0]?.value && (
              <> {store.infoStoreCategory[0]?.value}</>
            )}
          </p>
        </div>

        {/* 탭 */}
        <TabList
          tabs={["홈", "패키지", "후기"]}
          selected={selectedTab}
          onChange={(index) => setSelectedTab(index)}
        />

        {/* 탭 - 홈 */}
        {selectedTab === 0 && (
          <StoreOverviewTab
            onClickAgreementMore={() => setSelectedTab(1)}
            onClickReviewMore={() => setSelectedTab(2)}
          />
        )}

        {/* 탭 - 패키지 */}
        {selectedTab === 1 && <StoreCollaborationTab />}

        {/* 탭 - 후기 */}
        {selectedTab === 2 && <StoreReviewTab />}

        {/* 추천 상점 */}
        <StoreRecommendedTab />
      </div>

      {/* 하단 고정 버튼 */}
      {/* <div className="w-full px-4 py-2 bg-gray-100 border-t border-gray-300">
        <Button variant="primary" size="lg" onClick={() => {}}>
          채팅하기
        </Button>
      </div> */}
    </div>
  );
}

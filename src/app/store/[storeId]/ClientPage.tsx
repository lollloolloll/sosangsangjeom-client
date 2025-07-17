"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  StoreOverviewTab,
  StoreCollaborationTab,
  StoreReviewTab,
} from "@/views/store";
import Header from "@/widgets/header/ui/Header";
import { StoreCard, StoreData, StoreUniqueData } from "@/entities/store";
import { Button, FavoriteButton, Thumbnail, TabList } from "@/shared";

interface Props {
  initialData: StoreUniqueData;
  recommendedStores: StoreData[];
}

export default function StoreDetailPage({
  initialData,
  recommendedStores,
}: Props) {
  const router = useRouter();

  const store = initialData;

  const [selectedTab, setSelectedTab] = useState(0); // 탭 인덱스
  const [isScrolled, setIsScrolled] = useState(false); // 스크롤 여부 - 헤더 변경을 위함
  const nameRef = useRef<HTMLDivElement>(null);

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

  return (
    <div className="h-screen overflow-auto w-full bg-gray-100 pb-24">
      {/* 헤더 */}
      <div className="fixed top-0 left-0 right-0 z-20">
        <Header
          variant="storeDetail"
          storeName={isScrolled ? store.name : ""}
          className={isScrolled ? "bg-gray-100 px-2" : "px-2"}
          onBackClick={() => {
            router.back();
          }}
          onHeartClick={() => {}}
          onShareClick={() => {}}
        />
      </div>

      {/* 상단 이미지 */}
      <div className="w-full max-w-md mx-auto overflow-x-auto scrollbar-hide">
        {store.images.length > 0 ? (
          <div className="flex gap-2 w-max">
            {store.images.map((image, idx) => (
              <div key={idx} className="flex-shrink-0 w-full max-w-md">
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
          <div className="w-full h-52" />
        )}
      </div>

      {/* 대표 정보 */}
      <div
        ref={nameRef}
        className="flex flex-col gap-1 px-4 py-3 border-b-[0.25rem] border-gray-200"
      >
        <div className="flex flex-row justify-between py-1">
          <p className="text-title font-bold text-gray-900">{store.name}</p>
          {/* 좋아요 정보 임시 */}
          <FavoriteButton
            isSelected={false}
            onToggle={() => {}}
            showCount
            count={12}
          />
        </div>
        <p className="text-callout text-gray-700">
          {store.address} ·{/*{store.infoStoreCategory[0].value}*/}
        </p>
      </div>

      {/* 탭 */}
      <TabList
        tabs={["홈", "협업", "후기"]}
        onChange={(index) => setSelectedTab(index)}
      />

      {/* 탭 - 홈 */}
      {selectedTab === 0 && (
        <StoreOverviewTab
          store={store}
          onClickReviewMore={() => setSelectedTab(2)}
        />
      )}

      {/* 탭 - 협업 */}
      {selectedTab === 1 && <StoreCollaborationTab store={store} />}

      {/* 탭 - 후기 */}
      {selectedTab === 2 && (
        <StoreReviewTab reviews={store.agreementsReviewTarget} />
      )}

      {/* 추천 상점 */}
      <p className="px-4 pt-5 pb-3 text-title font-bold text-gray-900 border-t border-gray-300">
        여긴 어때요?
      </p>
      {recommendedStores.length > 0 ? (
        <div className="px-4 flex gap-2 overflow-x-scroll scrollbar-hidden">
          {recommendedStores.map((store) => (
            <StoreCard
              key={store.id}
              name={store.name}
              category={store.infoStoreCategory?.[0]?.value || "기타"}
              address={store.address}
              onClick={() => router.push(`/store/${store.id}`)}
            />
          ))}
        </div>
      ) : (
        <div className="px-4 text-gray-400 text-sm">추천 상점이 없습니다.</div>
      )}
      {/* 하단 고정 버튼 */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 px-4 w-full bg-gray-100">
        <Button variant="primary" size="lg" onClick={() => {}}>
          채팅하기
        </Button>
      </div>
    </div>
  );
}

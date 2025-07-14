"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  StoreOverviewTab,
  StoreCollaborationTab,
  StoreReviewTab,
} from "@/views/store";
import Header from "@/widgets/header/ui/Header";
import { getStoreUnique, StoreData } from "@/entities/store";
import { Button, FavoriteButton, Thumbnail, TabList } from "@/shared";

export default function StorePage() {
  const { storeId } = useParams() as { storeId: string };
  const router = useRouter();

  const [store, setStore] = useState<StoreData | null>(null); // 상점 정보
  const [selectedTab, setSelectedTab] = useState(0); // 탭 인덱스
  const [isScrolled, setIsScrolled] = useState(false); // 스크롤 여부 - 헤더 변경을 위함
  const nameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetch = async () => {
      const res = await getStoreUnique({ id: Number(storeId) });
      setStore(res.data);
    };
    fetch();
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

  return (
    <div className="h-screen overflow-auto w-full bg-gray-100 pb-24">
      {/* 헤더 */}
      <div className="fixed top-0 left-0 right-0 z-20">
        <Header
          variant="storeDetail"
          storeName={isScrolled ? store?.name : ""}
          className={isScrolled ? "bg-gray-100 px-2" : "px-2"}
          onBackClick={() => {
            router.back();
          }}
          onHeartClick={() => {}}
          onShareClick={() => {}}
        />
      </div>

      {/* 상단 이미지 */}
      <div className="w-full max-w-md mx-auto">
        <Thumbnail
          src={store?.thumbnail}
          alt={store?.name}
          fullWidth
          aspectRatio="16/9"
        />
      </div>

      {/* 대표 정보 */}
      <div
        ref={nameRef}
        className="flex flex-col gap-1 px-4 py-3 border-b-[0.25rem] border-gray-200"
      >
        <div className="flex flex-row justify-between py-1">
          <p className="text-title font-bold text-gray-900">{store?.name}</p>
          <FavoriteButton
            isSelected={false}
            onToggle={() => {}}
            showCount
            count={12}
          />
        </div>
        <p className="text-callout text-gray-700">
          {store?.address} ·{/*{store?.infoStoreCategory[0].value}*/}
        </p>
      </div>

      {/* 탭 */}
      <TabList
        tabs={["홈", "협업", "후기"]}
        onChange={(index) => setSelectedTab(index)}
      />

      {/* 탭 - 홈 */}
      {selectedTab === 0 && <StoreOverviewTab store={store} />}

      {/* 탭 - 홈 */}
      {selectedTab === 1 && <StoreCollaborationTab />}

      {/* 탭 - 홈 */}
      {selectedTab === 2 && <StoreReviewTab />}

      {/* 하단 고정 버튼 */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 px-4 w-full bg-gray-100">
        <Button variant="primary" size="lg" onClick={() => {}}>
          채팅하기
        </Button>
      </div>
    </div>
  );
}

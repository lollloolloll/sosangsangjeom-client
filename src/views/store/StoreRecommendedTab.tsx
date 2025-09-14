"use client";

import { useEffect } from "react";
import {
  getStoresRecommend,
  StoreRecommendedCard,
  useStoreDetailStore,
} from "@/entities/store";
import { useRouter } from "next/navigation";
import { DraggableContainer, getShortAddress } from "@/shared";
import Default_Thumb from "@images/collaboration_thumb.png";

export default function StoreRecommendedTab() {
  const router = useRouter();

  const { recommendedStores, setRecommendedStores } = useStoreDetailStore();

  useEffect(() => {
    if (recommendedStores) return;

    getStoresRecommend({ page: 1, take: 10 }).then((res) => {
      setRecommendedStores(res.data);
    });
  }, [recommendedStores, setRecommendedStores]);

  if (!recommendedStores)
    return <p className="px-4 py-6 text-sm">불러오는 중...</p>;

  return (
    <>
      <p className="px-4 pt-5 pb-3 text-title font-bold text-gray-900">
        여긴 어때요?
      </p>
      {recommendedStores.length > 0 ? (
        <DraggableContainer className="px-4 flex gap-2">
          {recommendedStores.map((store) => (
            <StoreRecommendedCard
              key={store.id}
              thumbnail={store.thumbnail || Default_Thumb.src}
              name={store.name}
              category={store.infoStoreCategory[0]?.value || "카테고리"}
              address={getShortAddress(store.address)}
              onClick={() => router.push(`/store/${store.id}`)}
            />
          ))}
        </DraggableContainer>
      ) : (
        <div className="px-4 text-gray-400 text-sm">추천 상점이 없습니다.</div>
      )}
    </>
  );
}

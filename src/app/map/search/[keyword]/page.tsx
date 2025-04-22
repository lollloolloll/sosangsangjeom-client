"use client";

import {
  DetailedStoreListItem,
  useInfiniteStoreRequests,
} from "@/entities/store";
import { Button, Chip } from "@/shared";
import BannerList from "@/widgets/banner/ui/BannerList";
import { useParams, useRouter } from "next/navigation";

export default function SearchResultPage() {
  const { keyword } = useParams() as { keyword: string };
  const decodedKeyword = decodeURIComponent(keyword);
  const router = useRouter();
  const { data, isLoading, triggerRef } =
    useInfiniteStoreRequests(decodedKeyword);

  // 상단 3개, 나머지 분리
  const topItems = data.slice(0, 3);
  const restItems = data.slice(3);

  return (
    <div className="px-4 bg-gray-100">
      {/* 상단 필터 */}
      <div className="flex flex-col py-3 gap-3">
        <p className="py-1 text-title text-gray-900">가게</p>
        <div className="flex gap-2">
          <Chip dropdown isSelected={false} onClick={() => {}}>
            추천순
          </Chip>
          <Chip dropdown isSelected={false} onClick={() => {}}>
            카테고리
          </Chip>
        </div>
      </div>

      {/* 상위 3개 아이템 */}
      <div className="flex flex-col">
        {topItems.map((item) => (
          <DetailedStoreListItem
            key={item.id}
            thumbnailUrl={item.thumbnail}
            name={item.name}
            description={item.content}
            category={item.infoStoreCategory[0].value}
            distance="1.2km"
            liked={false}
            onLikeToggle={() => {}}
            onClick={() => {
              router.push(`/store/${item.storeId}`);
            }}
          />
        ))}
      </div>

      {/* 기획전 배너 */}
      <div className="flex flex-col py-3">
        <p className="py-1 text-title text-gray-900">기획전</p>
        <BannerList
          banners={[
            { imageUrl: "https://placehold.co/600x400/png", onClick: () => {} },
            { imageUrl: "https://placehold.co/600x400/png", onClick: () => {} },
            { imageUrl: "https://placehold.co/600x400/png", onClick: () => {} },
          ]}
        />
      </div>

      {/* 나머지 검색 결과 */}
      <div className="flex flex-col">
        {restItems.map((item) => (
          <DetailedStoreListItem
            key={item.id}
            thumbnailUrl={item.thumbnail}
            name={item.name}
            description={item.content}
            category={item.infoStoreCategory[0].value}
            distance="1.2km"
            liked={false}
            onLikeToggle={() => {}}
            onClick={() => {
              router.push(`/store/${item.storeId}`);
            }}
          />
        ))}
        <div ref={triggerRef} className="h-32" />
        {isLoading && <p className="text-center py-2">불러오는 중...</p>}
      </div>

      {/* 하단 고정 지도보기 버튼 */}
      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-30">
        <Button
          variant="primary"
          size="md"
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

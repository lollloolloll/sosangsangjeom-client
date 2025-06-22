"use client";

import { useRouter } from "next/navigation";
import ChipList from "@/widgets/chipList/ui/ChipList";
import FloatingSheet from "@/widgets/floatingSheet/ui/FloatingSheet";
import { searchStore } from "@/entities/search";
import {
  DetailedCollaborationItem,
  useInfiniteCollaborationRequests,
} from "@/entities/collaboration";
import { Button, SearchInput } from "@/shared";

export default function MapPage() {
  const router = useRouter();

  const searchTerm = searchStore((s) => s.searchTerm);

  const { data, isLoading, triggerRef, scrollContainerRef } =
    useInfiniteCollaborationRequests();

  return (
    <div>
      <div className="flex flex-col pt-2 gap-[0.625rem] z-10">
        <div className="relative px-4">
          <SearchInput
            value=""
            onChange={() => {}}
            placeholder="지역, 업종으로 검색하세요"
          />
          {/* 클릭 오버레이 */}
          <div
            onClick={() => {
              router.push("/map/search");
            }}
            className="absolute inset-0 z-10"
          />
        </div>
        <div className="pl-4">
          <ChipList
            chipList={[
              "협업 중인 매장만",
              "음식점",
              "카페",
              "베이커리",
              "사진관",
            ]}
            onChipClick={(chip) => console.log(chip)}
          />
        </div>
      </div>

      {/* 지도 */}

      <FloatingSheet
        location="사용자 위치"
        onHeaderSortClick={() => {}}
        scrollRef={scrollContainerRef}
      >
        {data.map((item) => (
          <DetailedCollaborationItem
            key={item.id}
            thumbnailUrl={item.thumbnail}
            title={item.title}
            category={item.infoAgreementsCategory?.value || ""}
            region={item.region}
            storename={item.storename}
            liked={true}
            onLikeToggle={() => {}}
            onClick={() => {
              router.push(`/collaborations/${item.id}`);
            }}
          />
        ))}
        <div ref={triggerRef} className="h-32" />

        {isLoading && <p>불러오는 중...</p>}
      </FloatingSheet>

      {/* 하단 고정 목록보기 버튼 */}
      {searchTerm && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-30">
          <Button
            variant="primary"
            size="md"
            isRounded
            onClick={() => {
              router.push(`/map/search/${encodeURIComponent(searchTerm)}`);
            }}
            className="!max-w-fit"
          >
            지도 보기
          </Button>
        </div>
      )}
    </div>
  );
}

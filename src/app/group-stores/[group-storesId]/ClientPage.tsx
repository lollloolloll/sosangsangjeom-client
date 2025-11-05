"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Header from "@/widgets/header/ui/Header";
import {
  GetGroupStoreUniqueData,
  useGroupStoreDetailStore,
} from "@/entities/group-stores";
import { Thumbnail, TabList } from "@/shared";
import {
  GroupStoreOverviewTab,
  GroupStoreCollaborationTab,
  GroupStoreMemberStoresTab,
} from "@/views/group-stores";

interface Props {
  initialData: GetGroupStoreUniqueData;
}

export default function GroupStoreDetailPage({ initialData }: Props) {
  const router = useRouter();
  const { "group-storesId": groupStoresId } = useParams();

  const [selectedTab, setSelectedTab] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const nameRef = useRef<HTMLDivElement>(null);

  const { groupStore, setGroupStore, clearGroupStore } =
    useGroupStoreDetailStore();
  const images = groupStore
    ? groupStore.images.length > 0
      ? groupStore.images
      : [groupStore.thumbnail]
    : [];

  useEffect(() => {
    if (!groupStore || groupStore.id !== Number(groupStoresId)) {
      clearGroupStore();
      setGroupStore(initialData);
    }
  }, [groupStoresId, initialData, groupStore, clearGroupStore, setGroupStore]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsScrolled(!entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    if (nameRef.current) observer.observe(nameRef.current);
    return () => observer.disconnect();
  }, []);

  if (!groupStore) return null;

  return (
    <div className={`h-screen flex flex-col w-full bg-gray-100`}>
      <div className="relative z-30">
        <Header
          variant="storeDetail"
          storeName={isScrolled ? groupStore.name : ""}
          className="px-2 absolute top-0 inset-x-0"
          onBackClick={() => router.back()}
          onShareClick={() => {}}
          onHeartClick={() => {}}
        />
      </div>
      <div className="flex-1 overflow-auto scrollbar-hidden">
        {/* 상단 이미지 영역 */}
        <div className="w-full mx-auto relative overflow-hidden h-96 bg-black">
          {/* 1. 배경 이미지: 컨테이너를 꽉 채우도록 수정 */}
          {images.length > 0 && (
            <Thumbnail
              src={images[0] || ""}
              alt={`${groupStore.name} 대표 이미지`}
              // aspectRatio 제거, className으로 직접 스타일링
              className="w-full h-full object-cover"
            />
          )}

          {/* 2. 그라데이션 오버레이: 이미지 위에 겹쳐질 별도 레이어 */}
          <div
            className="absolute inset-0 z-10" // inset-0은 top, bottom, left, right를 0으로 설정
            style={{
              background:
                // 위에서 20%까지는 투명(0), 아래로 갈수록 검은색(0.55)으로 변하는 그라데이션
                "linear-gradient(180deg, rgba(0, 0, 0, 0) 20%, rgba(0, 0, 0, 0.55) 100%)",
            }}
          />

          {/* 3. 텍스트 컨텐츠: 그라데이션 위, z-index로 순서 지정 */}
          <div
            ref={nameRef}
            // z-20으로 그라데이션(z-10)보다 위에 오도록 설정
            // 배경 스타일은 모두 제거
            className="absolute bottom-0 left-0 right-0 z-20 flex flex-col gap-4 p-6 w-full"
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-1">
                <p className="text-xs font-medium text-white">
                  해당 상점가의 꾸밈말
                </p>
              </div>
              <div className="flex items-center gap-1">
                <p className="text-2xl font-medium text-white">
                  도봉구 골목형상점가
                </p>
              </div>
            </div>
            <p className="text-sm text-white">
              안녕하세요, 많은 상인분들과 함께하고 있는
              도봉산옛길골목형성가입니다. 다양한 협업 소식을 전해드릴게요!
            </p>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gray-400 rounded-full"></div>
              <p className="text-xs font-medium text-white opacity-80">
                + {groupStore.memberStores?.length || 0}명의 상인분들이 함께하고
                있어요
              </p>
            </div>
          </div>
        </div>
        {/* 탭 */}
        <TabList
          tabs={["소속상점", "협업", "정보"]}
          selected={selectedTab}
          onChange={(index) => setSelectedTab(index)}
        />
        {selectedTab === 0 && (
          <GroupStoreMemberStoresTab groupStore={groupStore} />
        )}
        {selectedTab === 1 && (
          <GroupStoreCollaborationTab groupStore={groupStore} />
        )}
        {selectedTab === 2 && <GroupStoreOverviewTab groupStore={groupStore} />}
      </div>
    </div>
  );
}

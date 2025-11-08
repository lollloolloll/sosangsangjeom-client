"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Header from "@/widgets/header/ui/Header";
import {
  GetGroupStoreUniqueData,
  useGroupStoreDetailStore,
} from "@/entities/group-stores";
import { TabList } from "@/shared";
import {
  GroupStoreOverviewTab,
  GroupStoreCollaborationTab,
  GroupStoreMemberStoresTab,
} from "@/views/group-stores";

import { GroupStoreImageOverlay } from "@/entities/group-stores";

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
      ? groupStore.images.filter((image): image is string => image !== null)
      : [groupStore.thumbnail].filter((image): image is string => image !== null)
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
    <div className={`h-screen flex flex-col w-full bg-gray-100 pb-32`}>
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
        <GroupStoreImageOverlay
          ref={nameRef}
          images={images}
          name={groupStore.name}
          description={
            "안녕하세요, 많은 상인분들과 함께하고 있는 도봉산옛길골목형성가입니다. 다양한 협업 소식을 전해드릴게요!"
          }
          memberCount={groupStore.memberStores?.length || 0}
        />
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

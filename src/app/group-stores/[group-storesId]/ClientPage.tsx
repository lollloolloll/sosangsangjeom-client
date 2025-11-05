"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Header from "@/widgets/header/ui/Header";
import {
  GetGroupStoreUniqueData,
  useGroupStoreDetailStore,
} from "@/entities/group-stores";
import {
  Thumbnail,
  TabList,
  getShortAddress,
  useSwipe,
} from "@/shared";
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

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);

  const {
    groupStore,
    setGroupStore,
    clearGroupStore,
  } = useGroupStoreDetailStore();

  const images = groupStore
    ? groupStore.images.length > 0
      ? groupStore.images
      : [groupStore.thumbnail]
    : [];

  const goNext = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const goPrev = () => {
    setCurrentImageIndex(
      (prevIndex) => (prevIndex - 1 + images.length) % images.length
    );
  };

  const swipeHandlers = useSwipe(goNext, goPrev);

  useEffect(() => {
    if (!groupStore || groupStore.id !== Number(groupStoresId)) {
      clearGroupStore();
      setGroupStore(initialData);
    }
  }, [
    groupStoresId,
    initialData,
    groupStore,
    clearGroupStore,
    setGroupStore,
  ]);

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

  const shortAddress = getShortAddress(groupStore.address);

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
        <div
          className="w-full mx-auto relative overflow-hidden cursor-pointer"
          {...swipeHandlers}
          onClick={(e) => {
            if (swipeHandlers.getHasSwiped()) return;

            if (images.length > 1) {
              const target = e.currentTarget;
              const rect = target.getBoundingClientRect();
              const clickX = e.clientX - rect.left;
              const width = target.offsetWidth;

              if (clickX < width * 0.3) {
                goPrev();
                return;
              }
              if (clickX > width * 0.7) {
                goNext();
                return;
              }
            }
            setIsImageModalOpen(true);
          }}
        >
          <div
            className="flex transition-transform duration-300 ease-in-out"
            style={{ transform: `translateX(-${currentImageIndex * 100}%)` }}
          >
            {images.map((image: string | null, idx: number) => (
              <div key={idx} className="flex-shrink-0 w-full">
                <Thumbnail
                  src={image || ""}
                  alt={`${groupStore.name} 이미지 ${idx + 1}`}
                  fullWidth
                  aspectRatio="16/9"
                />
              </div>
            ))}
          </div>

          {images.length > 1 && (
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
              {images.map((_: string | null, idx: number) => (
                <span
                  key={idx}
                  className={`block w-2 h-2 rounded-full ${
                    currentImageIndex === idx ? "bg-white" : "bg-gray-400"
                  }`}
                ></span>
              ))}
            </div>
          )}
        </div>

        {isImageModalOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50"
            onClick={() => setIsImageModalOpen(false)}
          >
            <Image
              src={images[currentImageIndex] || ""}
              alt={`${groupStore.name} 이미지 ${currentImageIndex + 1}`}
              className="max-w-full max-h-full object-contain w-auto h-auto"
              width={800}
              height={600}
            />
          </div>
        )}

        {/* 대표 정보 */}
        <div
          ref={nameRef}
          className="flex flex-col gap-1 px-4 py-3 border-b-[0.25rem] border-gray-200"
        >
          <div className="flex flex-row justify-between py-1">
            <p className="text-title font-bold text-gray-900">{groupStore.name}</p>
          </div>
          <p className="text-callout text-gray-700">
            {shortAddress}
          </p>
        </div>

        {/* 탭 */}
        <TabList
          tabs={["소속상점", "협업", "정보"]}
          selected={selectedTab}
          onChange={(index) => setSelectedTab(index)}
        />
        {selectedTab === 0 && <GroupStoreMemberStoresTab groupStore={groupStore} />}
        {selectedTab === 1 && <GroupStoreCollaborationTab groupStore={groupStore} />}
        {selectedTab === 2 && <GroupStoreOverviewTab groupStore={groupStore} />}
      </div>
    </div>
  );
}
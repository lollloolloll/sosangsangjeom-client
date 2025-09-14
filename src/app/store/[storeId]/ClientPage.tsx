"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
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
  FavoriteButton,
  Thumbnail,
  TabList,
  getShortAddress,
  mobileCtaPadding,
  useSwipe,
} from "@/shared";

interface Props {
  initialData: GetStoreUniqueData;
}

export default function StoreDetailPage({ initialData }: Props) {
  const router = useRouter();
  const { storeId } = useParams();

  const [selectedTab, setSelectedTab] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const nameRef = useRef<HTMLDivElement>(null);

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);

  const {
    store,
    setStore,
    clearStore,
    clearAgreements,
    clearReviews,
    clearRecommendedStores,
  } = useStoreDetailStore();

  const images = store
    ? store.images.length > 0
      ? store.images
      : [store.thumbnail]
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
  // [수정 끝]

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

  useEffect(() => {
    const fetchUserLikes = async () => {
      const res = await getStoreLikes();
      const likedStoreIds = res.data.map((item) => item.storeId);
      setIsLiked(likedStoreIds.includes(Number(storeId)));
    };
    fetchUserLikes();
  }, [storeId]);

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

  if (!store) return null;

  const handleToggleLike = async () => {
    try {
      await postStoreLikes({ storeId: Number(storeId) });
      if (isLiked) {
        setStore({
          ...store,
          _count: { ...store._count, storeLike: store._count.storeLike - 1 },
        });
        setIsLiked(false);
      } else {
        setStore({
          ...store,
          _count: { ...store._count, storeLike: store._count.storeLike + 1 },
        });
        setIsLiked(true);
      }
    } catch (err) {
      console.error("좋아요 토글 실패", err);
    }
  };

  const shortAddress = getShortAddress(store.address);

  return (
    <div
      className={`h-screen flex flex-col w-full bg-gray-100 ${mobileCtaPadding}`}
    >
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
            {images.map((image, idx) => (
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

          {images.length > 1 && (
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
              {images.map((_, idx) => (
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
              alt="Enlarged Image"
              className="max-w-full max-h-full object-contain"
              width={800}
              height={600}
              style={{ width: "auto", height: "auto" }}
            />
          </div>
        )}
        {/* [수정 끝] */}

        {/* 대표 정보 */}
        <div
          ref={nameRef}
          className="flex flex-col gap-1 px-4 py-3 border-b-[0.25rem] border-gray-200"
        >
          <div className="flex flex-row justify-between py-1">
            <p className="text-title font-bold text-gray-900">{store.name}</p>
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
        {selectedTab === 0 && (
          <StoreOverviewTab
            onClickAgreementMore={() => setSelectedTab(1)}
            onClickReviewMore={() => setSelectedTab(2)}
          />
        )}
        {selectedTab === 1 && <StoreCollaborationTab />}
        {selectedTab === 2 && <StoreReviewTab />}

        <StoreRecommendedTab />
      </div>
    </div>
  );
}

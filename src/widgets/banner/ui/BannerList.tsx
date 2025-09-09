"use client";
import { useEffect, useRef, useState } from "react";
import { BannerItem, Pagination, useSwipe } from "@/shared";
import { IBannerItemProps } from "@/shared/ui/BannerItem";

interface IBannerListProps {
  banners: IBannerItemProps[];
}

export default function BannerList({ banners }: IBannerListProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const bannerWidthRatio = 0.92;
  const gapPx = 16;

  const scrollToIndex = (index: number) => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const containerWidth = container.offsetWidth;
    const children = container.children;
    const target = children[index] as HTMLElement;

    // 타겟 배너의 offsetLeft + width/2 - 컨테이너 중앙
    const scrollX =
      target.offsetLeft + target.offsetWidth / 2 - containerWidth / 2;

    container.scrollTo({
      left: scrollX,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % banners.length;
      scrollToIndex(nextIndex);
      setCurrentIndex(nextIndex);
    }, 4000);

    return () => clearInterval(interval);
  }, [currentIndex, banners.length]);

  const handleScroll = () => {
    if (!containerRef.current) return;

    const containerWidth = containerRef.current.offsetWidth;
    const itemWidth = containerWidth * bannerWidthRatio;
    const scrollLeft = containerRef.current.scrollLeft;

    const index = Math.round(
      (scrollLeft + (containerWidth - itemWidth) / 2) / (itemWidth + gapPx)
    );

    setCurrentIndex(index);
  };

  const onSwipeLeft = () => {
    const nextIndex = (currentIndex + 1) % banners.length;
    scrollToIndex(nextIndex);
    setCurrentIndex(nextIndex);
  };

  const onSwipeRight = () => {
    const prevIndex = (currentIndex - 1 + banners.length) % banners.length;
    scrollToIndex(prevIndex);
    setCurrentIndex(prevIndex);
  };

  const { getHasSwiped, ...swipeHandlers } = useSwipe(onSwipeLeft, onSwipeRight);

  const handleBannerClick = (originalOnClick: React.MouseEventHandler<HTMLDivElement>) => (event: React.MouseEvent<HTMLDivElement>) => {
    if (!getHasSwiped()) {
      originalOnClick(event);
    }
  };

  return (
    <div className="relative">
      <div
        ref={containerRef}
        onScroll={handleScroll}
        {...swipeHandlers}
        className="flex overflow-x-auto px-4 gap-[0.63rem] scroll-snap-x snap-mandatory no-scrollbar scrollbar-hidden cursor-pointer"
        style={{ touchAction: "pan-y" }}
      >
        {banners.map((banner, idx) => (
          <div key={idx} className="shrink-0 w-[100%]" onClick={handleBannerClick(banner.onClick)}>
            <BannerItem {...banner} onClick={handleBannerClick(banner.onClick)} /> {/* Pass the wrapped onClick to BannerItem */}
          </div>
        ))}
      </div>

      <div className="absolute bottom-2 right-6">
        <Pagination current={currentIndex + 1} total={banners.length} />
      </div>
    </div>
  );
}

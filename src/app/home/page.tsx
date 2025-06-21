"use client";

import { useRouter } from "next/navigation";
import {
  CollaborationGalleryItem,
  getAgreementRequests,
  GetAgreementsData,
} from "@/entities/collaboration";
import BannerList from "@/widgets/banner/ui/BannerList";
import Header from "@/widgets/header/ui/Header";
import { Button, FabButton } from "@/shared";
import { useEffect, useState } from "react";
import { HomeCategoryMenu, HomeNavLink } from "@/entities/home";

// 추후 href 수정 예정
const homeNavItems = [
  { label: "전체 협업", href: "/collaborations" },
  { label: "함께 제작", href: "/collaborations" },
  { label: "함께 할인", href: "/collaborations" },
  { label: "공동구매", href: "/collaborations" },
  { label: "공간공유", href: "/collaborations" },
] as const;

export default function Home() {
  const router = useRouter();

  const [data, setData] = useState<GetAgreementsData[]>(); // 임시

  useEffect(() => {
    async function fetchCollaborationList() {
      try {
        const response = await getAgreementRequests({
          keyword: undefined,
          page: 1,
          take: 10,
          sort: "CREATED_AT:DESC",
        });

        console.log("협업 목록:", response.data);
        setData(response.data);
      } catch (error) {
        console.error("협업 요청 실패:", error);
      }
    }

    fetchCollaborationList();
  }, []);

  return (
    <div className="h-screen overflow-hidden">
      {/* 스크롤 가능한 영역 */}
      <div className="overflow-y-auto scrollbar-hidden h-full flex flex-col gap-6 pb-44">
        {/* 헤더 */}
        <Header
          variant="default"
          title="소상상점"
          onSearchClick={() => {}}
          onChatClick={() => {
            router.push("/chat");
          }}
          className="pl-4 pr-2"
        />

        {/* 카테고리 바로가기 메뉴 */}
        <div className="flex gap-1 px-4">
          {homeNavItems.map((item) => {
            return (
              <HomeCategoryMenu
                key={item.label}
                label={item.label}
                onClick={() => {
                  router.push(item.href);
                }}
              />
            );
          })}
        </div>

        {/* 협업 추천 파트 */}
        <div>
          <HomeNavLink
            highlightText="신메뉴 개발"
            rightText="함께 해요"
            onClick={() => {
              router.push("/collaborations");
            }}
          />
          <div className="w-full flex pl-4 gap-3 overflow-y-scroll scrollbar-hidden">
            {data?.map((item) => (
              <CollaborationGalleryItem
                key={item.id}
                thumbnailUrl={item.thumbnail}
                title={item.title}
                category={item.infoAgreementsCategory?.value || ""}
                region={item.region}
                storename={item.storename}
                onClick={() => {
                  router.push(`/collaborations/${item.id}`);
                }}
              />
            ))}
          </div>
        </div>

        {/* 협업 추천 파트 */}
        <div>
          <HomeNavLink
            leftText="우리"
            highlightText="상점 비는 시간 공유"
            rightText="해요!"
            onClick={() => {
              router.push("/collaborations");
            }}
          />
          <div className="w-full flex pl-4 gap-3 overflow-y-scroll scrollbar-hidden">
            {data?.map((item) => (
              <CollaborationGalleryItem
                key={item.id}
                thumbnailUrl={item.thumbnail}
                title={item.title}
                category={item.infoAgreementsCategory?.value || ""}
                region={item.region}
                storename={item.storename}
                onClick={() => {
                  router.push(`/collaborations/${item.id}`);
                }}
              />
            ))}
          </div>
        </div>

        {/* 기획전 배너 */}
        <div className="flex flex-col py-2">
          <BannerList
            banners={[
              {
                imageUrl: "https://placehold.co/600x400/png",
                onClick: () => {},
              },
              {
                imageUrl: "https://placehold.co/600x400/png",
                onClick: () => {},
              },
              {
                imageUrl: "https://placehold.co/600x400/png",
                onClick: () => {},
              },
            ]}
          />
        </div>

        {/* 협업 추천 파트 */}
        <div>
          <HomeNavLink
            highlightText="공동 구매"
            rightText="함께 할 사장님들!"
            onClick={() => {
              router.push("/collaborations");
            }}
          />
          <div className="w-full flex pl-4 gap-3 overflow-y-scroll scrollbar-hidden">
            {data?.map((item) => (
              <CollaborationGalleryItem
                key={item.id}
                thumbnailUrl={item.thumbnail}
                title={item.title}
                category={item.infoAgreementsCategory?.value || ""}
                region={item.region}
                storename={item.storename}
                onClick={() => {
                  router.push(`/collaborations/${item.id}`);
                }}
              />
            ))}
          </div>
        </div>

        {/* 협업 추천 파트 */}
        <div>
          <HomeNavLink
            leftText="이웃 상점과"
            highlightText="할인 파트너"
            onClick={() => {
              router.push("/collaborations");
            }}
          />
          <div className="w-full flex pl-4 gap-3 overflow-y-scroll scrollbar-hidden">
            {data?.map((item) => (
              <CollaborationGalleryItem
                key={item.id}
                thumbnailUrl={item.thumbnail}
                title={item.title}
                category={item.infoAgreementsCategory?.value || ""}
                region={item.region}
                storename={item.storename}
                onClick={() => {
                  router.push(`/collaborations/${item.id}`);
                }}
              />
            ))}
          </div>
        </div>

        {/* 협업 만들기 파트 */}
        <div className="flex flex-col px-4 gap-2">
          <p className="text-title text-gray-900 font-bold p-4">
            원하는 모임을 찾지 못했나요?
          </p>
          <div className="flex justify-between items-center p-4 bg-gray-200 rounded-lg">
            <p className="text-body text-Chateau-Green-400 w-40">
              내가 원하는 협업 방식으로 지금 만들어보세요!
            </p>
            <Button
              variant="primary"
              onClick={() => router.push("/collaborations/new")}
              size="sm"
              className="!w-[5.375rem]"
              isRounded
            >
              협업 만들기
            </Button>
          </div>
        </div>
      </div>
      <div className="absolute bottom-24 right-4 z-30">
        <FabButton onClick={() => router.push("/collaborations/new")} />
      </div>
    </div>
  );
}

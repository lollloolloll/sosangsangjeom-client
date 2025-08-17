"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  CollaborationGalleryItem,
  CollaborationStoryCard,
  getAgreementRequests,
  GetAgreementsData,
  GetAgreementTypesData,
  getAgreementTypesRequests,
} from "@/entities/collaboration";
import {
  BANNER_POSITION,
  BANNER_STATE,
  GetBannersData,
  getBannersRequests,
  HomeCategoryMenu,
  HomeNavLink,
} from "@/entities/home";
import BannerList from "@/widgets/banner/ui/BannerList";
import Header from "@/widgets/header/ui/Header";
import { Button, FabButton } from "@/shared";
import { GetUserData, getUsersOwn } from "@/entities/user";

// 추후 href 수정 예정
const homeNavItems = [
  { label: "전체 소상팩", href: "/collaborations" },
  { label: "소상팩", href: "/collaborations" },
  { label: "함께 할인", href: "/collaborations" },
  { label: "공동구매", href: "/collaborations" },
  { label: "공간공유", href: "/collaborations" },
] as const;

export default function Home() {
  const router = useRouter();

  const [collaborationList, setCollaborationList] =
    useState<GetAgreementsData[]>(); // 소상팩 리스트
  const [typeList, setTypeList] = useState<GetAgreementTypesData[]>(); // 소상팩 타입
  const [bannerList, setBannerList] = useState<GetBannersData[]>();

  // 협업 타입 불러오기
  useEffect(() => {
    const fetchTypes = async () => {
      try {
        const { data } = await getAgreementTypesRequests({
          page: 1,
          take: 10,
        });
        setTypeList(Array.isArray(data) ? data : [data]);
      } catch (error) {
        console.error("타입 불러오기 실패:", error);
      }
    };

    fetchTypes();
  }, []);

  // 협업 목록 불러오기
  useEffect(() => {
    async function fetchCollaborationList() {
      try {
        const response = await getAgreementRequests({
          page: 1,
          take: 10,
        });
        setCollaborationList(
          Array.isArray(response.data) ? response.data : [response.data]
        );
      } catch (error) {
        console.error("소상팩 요청 실패:", error);
      }
    }

    fetchCollaborationList();
  }, []);

  // 배너 불러오기
  useEffect(() => {
    async function fetchCollaborationList() {
      try {
        const res = await getBannersRequests({
          page: 1,
          take: 10,
        });
        setBannerList(res.data);
      } catch (error) {
        console.error("소상팩 요청 실패:", error);
      }
    }

    fetchCollaborationList();
  }, []);

  useEffect(() => {
    async function fetch() {
      try {
        const response = await getUsersOwn();
        const user: GetUserData = response.data;
        console.log(user);
      } catch (error) {
        console.error("소상팩 요청 실패:", error);
      }
    }

    fetch();
  }, []);

  // 하단 배너 아이템 분리
  const bottomBanners = (bannerList ?? [])
    .filter((b) => {
      const now = Date.now();
      const startsOk =
        !b.postingStartDate || Date.parse(b.postingStartDate) <= now;
      const endsOk = !b.postingEndDate || Date.parse(b.postingEndDate) >= now;
      return (
        b.position === BANNER_POSITION.HOME_BOTTOM &&
        b.state === BANNER_STATE.ENABLED &&
        startsOk &&
        endsOk
      );
    })
    .map((b) => ({
      imageUrl: b.imageUrl ?? undefined,
      onClick: () => {
        if (b.linkUrl) window.open(b.linkUrl, "_blank");
      },
    }));

  // 상단 배너 아이템 분리
  const mainBanners = (bannerList ?? []).filter((b) => {
    const now = Date.now();
    const startsOk =
      !b.postingStartDate || Date.parse(b.postingStartDate) <= now;
    const endsOk = !b.postingEndDate || Date.parse(b.postingEndDate) >= now;
    return (
      b.position === BANNER_POSITION.HOME_MAIN &&
      b.state === BANNER_STATE.ENABLED &&
      startsOk &&
      endsOk
    );
  });

  const splitMainTitle = (
    full: string,
    highlight: string
  ): [string, string, string] => {
    const index = full.indexOf(highlight);
    if (index === -1) return ["", highlight, ""];
    return [
      full.slice(0, index),
      highlight,
      full.slice(index + highlight.length),
    ];
  };

  return (
    <div className="relative h-screen overflow-hidden">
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

        {/* 상단(메인) 배너 */}
        {mainBanners.length > 0 && (
          <div className="pl-4">
            <div className="flex pr-4 overflow-x-auto gap-2 snap-x snap-mandatory no-scrollbar scrollbar-hidden">
              {mainBanners.map((b, idx) => (
                <div key={b.id ?? idx}>
                  <CollaborationStoryCard
                    thumbnailUrl={b.imageUrl}
                    title={b.title}
                    subtitle={b.content}
                    onClick={() => {}}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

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

        {/* 소상팩 추천 섹션 */}
        {typeList
          ?.filter((type) => type.isMain)
          .slice(0, 2)
          .map((type) => {
            const [leftText, highlightText, rightText] = splitMainTitle(
              type.mainTitle,
              type.mainTitleHighlightWord
            );

            const matchedCollaborations = collaborationList?.filter(
              (item) => item.agreementsTypeId === type.id
            );

            if (!matchedCollaborations?.length) return null;

            return (
              <div key={type.id}>
                <HomeNavLink
                  leftText={leftText}
                  highlightText={highlightText}
                  rightText={rightText}
                  onClick={() => router.push("/collaborations")}
                />
                <div className="w-full flex pl-4 gap-3 overflow-y-scroll scrollbar-hidden">
                  {matchedCollaborations.map((item) => (
                    <CollaborationGalleryItem
                      key={item.id}
                      thumbnailUrl={item.images[0]}
                      title={item.title}
                      category={type.value}
                      region={item.requestStore.name}
                      storename={item.requestStore.name}
                      onClick={() => router.push(`/collaborations/${item.id}`)}
                    />
                  ))}
                </div>
              </div>
            );
          })}

        {/* 기획전 배너 */}
        {bottomBanners.length > 0 && (
          <div className="flex flex-col py-2">
            <BannerList banners={bottomBanners} />
          </div>
        )}

        {/* 소상팩 추천 섹션 */}
        {typeList
          ?.filter((type) => type.isMain)
          .slice(2)
          .map((type) => {
            const [leftText, highlightText, rightText] = splitMainTitle(
              type.mainTitle,
              type.mainTitleHighlightWord
            );

            const matchedCollaborations = collaborationList?.filter(
              (item) => item.agreementsTypeId === type.id
            );

            if (!matchedCollaborations?.length) return null;

            return (
              <div key={type.id}>
                <HomeNavLink
                  leftText={leftText}
                  highlightText={highlightText}
                  rightText={rightText}
                  onClick={() => router.push("/collaborations")}
                />
                <div className="w-full flex pl-4 gap-3 overflow-y-scroll scrollbar-hidden">
                  {matchedCollaborations.map((item) => (
                    <CollaborationGalleryItem
                      key={item.id}
                      thumbnailUrl={item.images[0]}
                      title={item.title}
                      category={type.value}
                      region={item.requestStore.name}
                      storename={item.requestStore.name}
                      onClick={() => router.push(`/collaborations/${item.id}`)}
                    />
                  ))}
                </div>
              </div>
            );
          })}

        {/* 소상팩 만들기 */}
        <div className="flex flex-col px-4 gap-2">
          <p className="text-title text-gray-900 font-bold p-4">
            원하는 패키지를 찾지 못했나요?
          </p>
          <div className="flex justify-between items-center p-4 bg-gray-200 rounded-lg">
            <p className="text-body text-Chateau-Green-400 w-36">
              내가 원하는 패키지를 지금 만들어보세요!
            </p>
            <Button
              variant="primary"
              onClick={() => router.push("/collaborations/new")}
              size="sm"
              className="!w-[5.375rem]"
              isRounded
            >
              패키지 만들기
            </Button>
          </div>
        </div>
      </div>

      {/* FAB 버튼 */}
      <div className="fixed bottom-24 right-4 z-30 md:right-[calc(50vw-210px+1rem)]">
        <FabButton onClick={() => router.push("/collaborations/new")} />
      </div>
    </div>
  );
}

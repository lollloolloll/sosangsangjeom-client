"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import AllIcon from "@icons/all.svg";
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
import { Button, FabButton, DraggableContainer } from "@/shared";
export default function Home() {
  const router = useRouter();
  const searchParams = useSearchParams(); // Initialize useSearchParams

  const [collaborationList, setCollaborationList] =
    useState<GetAgreementsData[]>();
  const [typeList, setTypeList] = useState<GetAgreementTypesData[]>();
  const [bannerList, setBannerList] = useState<GetBannersData[]>();
  const [isLoading, setIsLoading] = useState(true);
  const [isSearchMode, setIsSearchMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [submittedSearchQuery, setSubmittedSearchQuery] = useState("");

  useEffect(() => {
    const initialSearchQuery = searchParams.get("search");
    if (initialSearchQuery) {
      setSubmittedSearchQuery(initialSearchQuery);
      setSearchQuery(initialSearchQuery);
    }

    const fetchData = async () => {
      setIsLoading(true);
      const fetchPromises = [];

      // 협업 타입 불러오기
      fetchPromises.push(
        getAgreementTypesRequests({ page: 1, take: 10 })
          .then(({ data }) => {
            setTypeList(Array.isArray(data) ? data : [data]);
            console.log(
              "Fetched agreement types:",
              JSON.stringify(data, null, 2)
            );
          })
          .catch((error) => {
            console.error("타입 불러오기 실패:", error);
          })
      );

      // 협업 목록 불러오기
      fetchPromises.push(
        getAgreementRequests({
          page: 1,
          take: 10,
          search: initialSearchQuery || submittedSearchQuery,
        }) // Pass search query
          .then((response) => {
            setCollaborationList(
              Array.isArray(response.data) ? response.data : [response.data]
            );
            console.log(
              "Fetched collaboration list:",
              JSON.stringify(response.data, null, 2)
            );
          })
          .catch((error) => {
            console.error("협업 목록 불러오기 실패:", error);
          })
      );

      // 배너 불러오기
      fetchPromises.push(
        getBannersRequests({ page: 1, take: 10 })
          .then((res) => {
            setBannerList(res.data);
            console.log(
              "Fetched banner list:",
              JSON.stringify(res.data, null, 2)
            );
          })
          .catch((error) => {
            console.error("배너 불러오기 실패:", error);
          })
      );

      await Promise.all(fetchPromises);
      setIsLoading(false);
    };

    fetchData();
  }, [searchParams, submittedSearchQuery]); // Added searchParams and submittedSearchQuery to dependencies

  // Function to update URL parameters
  const updateUrlParams = useCallback(
    (search: string) => {
      const newSearchParams = new URLSearchParams();
      if (search) {
        newSearchParams.set("search", search);
      }
      router.replace(`?${newSearchParams.toString()}`);
    },
    [router]
  );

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
      id: b.id,
      imageUrl: b.imageUrl ?? undefined,
      title: b.title ?? undefined,
      content: b.content ?? undefined,
      onClick: () => {
        if (b.linkUrl) window.open(b.linkUrl, "_blank");
      },
    }));
  console.log(
    "Filtered bottom banners:",
    JSON.stringify(bottomBanners, null, 2)
  );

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
  console.log("Filtered main banners:", JSON.stringify(mainBanners, null, 2));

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

  const handleSearchClick = () => {
    setIsSearchMode(true);
    setSearchQuery(submittedSearchQuery);
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "Enter") {
      setSubmittedSearchQuery(searchQuery);
      setIsSearchMode(false);
      updateUrlParams(searchQuery);
    }
  };
  const handleCloseSearch = () => {
    setIsSearchMode(false);
    setSearchQuery("");
    setSubmittedSearchQuery(""); // Clear submitted search query
    updateUrlParams("");
  };
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p>불러오는 중...</p>
      </div>
    );
  }

  return (
    <div className="relative h-screen overflow-hidden">
      {/* 스크롤 가능한 영역 */}
      <div className="overflow-y-auto scrollbar-hidden h-full flex flex-col gap-6 pb-44">
        {/* 헤더 */}
        {isSearchMode ? (
          <Header
            variant="search"
            searchValue={searchQuery}
            onChangeSearch={setSearchQuery}
            onKeyDown={handleSearchKeyDown}
            onCloseClick={handleCloseSearch}
            placeholder="지역, 업종으로 검색하세요"
          />
        ) : (
          <Header
            variant="default"
            title="소상상점"
            onSearchClick={handleSearchClick} // Changed to handleSearchClick
            onChatClick={() => {
              router.push("/chat");
            }}
            className="pl-4 pr-2"
          />
        )}

        {/* 상단(메인) 배너 */}
        {mainBanners.length > 0 && (
          <div className="pl-4">
            <DraggableContainer className="pr-4 gap-2">
              {mainBanners.map((b, idx) => (
                <CollaborationStoryCard
                  key={b.id ?? idx}
                  thumbnailUrl={b.imageUrl}
                  title={b.title}
                  subtitle={b.content}
                  onClick={() => {
                    router.push(`${b.linkUrl}`);
                  }}
                />
              ))}
            </DraggableContainer>
          </div>
        )}

        {/* 카테고리 바로가기 메뉴 */}
        <div className="flex gap-1 px-4">
          <HomeCategoryMenu
            label="모든 패키지"
            icon={AllIcon}
            onClick={() => router.push("/collaborations")}
          />
          {typeList?.map((item) => (
            <HomeCategoryMenu
              key={item.id}
              label={item.value}
              iconUrl={`${item.iconUrl}`}
              onClick={() => {
                router.push(`/collaborations?agreementsTypeId=${item.id}`);
              }}
            />
          ))}
        </div>

        {/* 소상팩 추천 섹션 */}
        {typeList
          ?.filter((type) => type.isMain)
          .slice(0, 2)
          .map((type) => {
            console.log(
              "Processing type (slice 0,2):",
              JSON.stringify(type, null, 2)
            );
            const [leftText, highlightText, rightText] = splitMainTitle(
              type.mainTitle,
              type.mainTitleHighlightWord
            );

            const matchedCollaborations = collaborationList?.filter(
              (item) => item.agreementsType.id === type.id
            );
            console.log(
              `Matched collaborations for type ${type.id}:`,
              JSON.stringify(matchedCollaborations, null, 2)
            );

            if (!matchedCollaborations?.length) return null;

            return (
              <div key={type.id}>
                <HomeNavLink
                  leftText={leftText}
                  highlightText={highlightText}
                  rightText={rightText}
                  onClick={() =>
                    router.push(`/collaborations?agreementsTypeId=${type.id}`)
                  }
                />
                <DraggableContainer className="w-full pl-4 pr-4 gap-3 cursor-pointer">
                  {matchedCollaborations.map((item) => (
                    <CollaborationGalleryItem
                      key={item.id}
                      thumbnailUrl={item.images[0]}
                      title={item.title}
                      category={item.agreementsType.value}
                      region={item.requestStore.address ?? ""}
                      storename={item.requestStore.name}
                      onClick={() => router.push(`/collaborations/${item.id}`)}
                    />
                  ))}
                </DraggableContainer>
              </div>
            );
          })}

        {/* 기획전 배너 */}
        {bottomBanners.length > 0 && (
          <div className="flex flex-col py-2 " style={{ touchAction: "none" }}>
            <BannerList banners={bottomBanners} />
          </div>
        )}

        {/* 소상팩 추천 섹션 */}
        {typeList
          ?.filter((type) => type.isMain)
          .slice(2)
          .map((type) => {
            console.log(
              "Processing type (slice 2):",
              JSON.stringify(type, null, 2)
            );
            const [leftText, highlightText, rightText] = splitMainTitle(
              type.mainTitle,
              type.mainTitleHighlightWord
            );

            const matchedCollaborations = collaborationList?.filter(
              (item) => item.agreementsType.id === type.id
            );
            console.log(
              `Matched collaborations for type ${type.id}:`,
              JSON.stringify(matchedCollaborations, null, 2)
            );

            if (!matchedCollaborations?.length) return null;

            return (
              <div key={type.id}>
                <HomeNavLink
                  leftText={leftText}
                  highlightText={highlightText}
                  rightText={rightText}
                  onClick={() =>
                    router.push(`/collaborations?agreementsTypeId=${type.id}`)
                  }
                />
                <DraggableContainer className="w-full pl-4 pr-4 gap-3 cursor-pointer">
                  {matchedCollaborations.map((item) => (
                    <CollaborationGalleryItem
                      key={item.id}
                      thumbnailUrl={item.images[0]}
                      title={item.title}
                      category={item.agreementsType.value}
                      region={item.requestStore.address ?? ""}
                      storename={item.requestStore.name}
                      onClick={() => router.push(`/collaborations/${item.id}`)}
                    />
                  ))}
                </DraggableContainer>
              </div>
            );
          })}

        {/* 소상팩 만들기 */}
        <div className="flex flex-col px-4 gap-2">
          <p className="text-title text-gray-900 font-bold">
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
      <div className="fixed bottom-24 left-0 right-0 z-30 flex justify-center pointer-events-none">
        <div className="w-full max-w-none md:max-w-[360px] relative pointer-events-auto">
          {/* 360px 컨테이너 안에서 오른쪽 끝 배치 */}
          <div className="absolute right-4 bottom-0">
            <FabButton onClick={() => router.push("/collaborations/new")} />
          </div>
        </div>
      </div>
    </div>
  );
}

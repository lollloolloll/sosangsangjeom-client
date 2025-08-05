"use client";
import { useRouter } from "next/navigation";
import React, { useState, useEffect, useRef } from "react";
import { CollaborationList } from "@/views/collaboration/CollaborationList";
import Header from "@/widgets/header/ui/Header";
import ChipList from "@/widgets/chipList/ui/ChipList";
import {
  GetAgreementTypesData,
  getAgreementTypesRequests,
  AGREEMENTS_PROGRESS_STATE,
} from "@/entities/collaboration";
import { FabButton, TabList } from "@/shared";

export default function CollaborationPage() {
  const router = useRouter();

  const TAB_TO_PROGRESS_STATE: Record<
    string,
    AGREEMENTS_PROGRESS_STATE | undefined
  > = {
    전체: undefined,
    모집중: AGREEMENTS_PROGRESS_STATE.RECRUITING,
    진행중: AGREEMENTS_PROGRESS_STATE.STARTING,
    완료: AGREEMENTS_PROGRESS_STATE.COMPLETED,
  };

  const SORT_MAP: Record<string, "CREATED_AT:DESC" | "CREATED_AT:ASC"> = {
    최신순: "CREATED_AT:DESC",
    인기순: "CREATED_AT:ASC",
  };
  const [agreementTypes, setAgreementTypes] = useState<GetAgreementTypesData[]>(
    []
  );
  const [selectedTab, setSelectedTab] = useState("전체");
  const [selectedAgreementTypeId, setSelectedAgreementTypeId] = useState<
    number | undefined
  >(undefined);
  const [selectedSort, setSelectedSort] = useState("최신순");

  const [isSearchMode, setIsSearchMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [submittedSearchQuery, setSubmittedSearchQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const headerAndFilterRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    getAgreementTypesRequests({
      page: 1,
      take: 10,
    }).then((res) => {
      setAgreementTypes(res.data);
    });
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // 관찰 대상(headerAndFilterRef)이 뷰포트를 벗어나면 isScrolled를 true로 설정
        setIsScrolled(!entry.isIntersecting);
      },
      // 1px만 벗어나도 감지하도록 rootMargin 설정
      { rootMargin: "-1px 0px 0px 0px", threshold: 0 }
    );

    if (headerAndFilterRef.current) {
      observer.observe(headerAndFilterRef.current);
    }

    return () => {
      // 컴포넌트 언마운트 시 observer 정리
      if (headerAndFilterRef.current) {
        observer.unobserve(headerAndFilterRef.current);
      }
    };
  }, []);

  const handleAgreementTypeClick = (chipValue: string | undefined) => {
    if (!chipValue) {
      setSelectedAgreementTypeId(undefined);
      return;
    }

    const selectedType = agreementTypes.find(
      (type) => type.value === chipValue
    );
    setSelectedAgreementTypeId(
      selectedType?.id === 0 ? undefined : selectedType?.id
    );
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;

    if (e.key === "Enter") {
      setSubmittedSearchQuery(searchQuery);
      setIsSearchMode(false);
    }
  };

  const handleSearchClick = () => {
    setIsSearchMode(true);
    setSearchQuery(submittedSearchQuery);
  };

  const handleCloseSearch = () => {
    setIsSearchMode(false);
    setSearchQuery("");
  };

  const filterKey = `${selectedTab}-${
    selectedAgreementTypeId || "all"
  }-${selectedSort}-${submittedSearchQuery}`;

  return (
    // 전체 레이아웃을 h-screen으로 유지하고, 스크롤은 내부에서 처리합니다.
    <div className="flex flex-col h-screen bg-gray-100">
      {/* --- 1. 스크롤 시 나타나는 고정 헤더 --- */}
      {isScrolled && (
        <div className="fixed top-0 left-0 right-0 z-20 bg-white shadow-sm">
          <div className="pl-4 pr-2">
            {isSearchMode ? (
              <Header
                variant="search"
                searchValue={searchQuery}
                onChangeSearch={setSearchQuery}
                onKeyDown={handleSearchKeyDown}
                onCloseClick={handleCloseSearch}
                placeholder="검색어를 입력하세요"
              />
            ) : (
              <Header
                variant="default"
                title="우리동네 협업"
                onSearchClick={handleSearchClick}
                onChatClick={() => router.push("/chat")}
              />
            )}
          </div>
        </div>
      )}

      {/* --- 2. 실제 스크롤되는 콘텐츠 영역 --- */}
      <div className="flex-1 overflow-y-auto">
        {/* --- 2a. 기존 헤더와 필터 영역 (관찰 대상) --- */}
        <div ref={headerAndFilterRef} className="bg-white">
          <div className="pl-4 pr-2 flex items-center space-x-2">
            {isSearchMode ? (
              <Header
                variant="search"
                searchValue={searchQuery}
                onChangeSearch={setSearchQuery}
                onKeyDown={handleSearchKeyDown}
                onCloseClick={handleCloseSearch}
                placeholder="검색어를 입력하세요"
              />
            ) : (
              <Header
                variant="default"
                title="우리동네 협업"
                onSearchClick={handleSearchClick}
                onChatClick={() => router.push("/chat")}
              />
            )}
          </div>
          <TabList
            tabs={["전체", "모집중", "진행중", "완료"]}
            selected={["전체", "모집중", "진행중", "완료"].indexOf(selectedTab)}
            onChange={(index) =>
              setSelectedTab(["전체", "모집중", "진행중", "완료"][index])
            }
          />
          <div className="flex flex-col gap-4 px-4 py-4">
            <p className="text-title text-gray-900">
              {selectedTab}
              <span> 협업</span>
            </p>
            <div className="flex items-start gap-2 overflow-x-auto whitespace-nowrap pb-1">
              <div className="flex-shrink-0">
                <ChipList
                  chipList={agreementTypes.map((item) => item.value)}
                  onChipClick={handleAgreementTypeClick}
                />
              </div>
              <div className=" flex-shrink-0">
                <ChipList
                  dropdown={["최신순", "인기순"]}
                  chipList={[]}
                  onChipClick={(dropdownItem) => {
                    if (dropdownItem) {
                      setSelectedSort(dropdownItem);
                    }
                  }}
                  onDropdownItemClick={(dropdownItem) =>
                    setSelectedSort(dropdownItem)
                  }
                />
              </div>
            </div>
          </div>
        </div>

        {/* --- 2b. 협업 목록 --- */}
        <div className="pt-2">
          <CollaborationList
            key={filterKey}
            filters={{
              progressState: TAB_TO_PROGRESS_STATE[selectedTab],
              agreementsTypeId: selectedAgreementTypeId,
              sort: SORT_MAP[selectedSort],
              search: submittedSearchQuery,
            }}
          />
        </div>
      </div>

      {/* --- 3. FAB 버튼 (기존과 동일) --- */}
      <div className="absolute bottom-24 right-4 z-30">
        <FabButton onClick={() => router.push("/collaborations/new")} />
      </div>
    </div>
  );
}

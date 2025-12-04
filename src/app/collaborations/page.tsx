"use client";
import { useRouter, useSearchParams } from "next/navigation"; // Added useSearchParams
import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from "react"; // Added useMemo
import { CollaborationList } from "@/views/collaboration";
import Header from "@/widgets/header/ui/Header";
import ChipList from "@/widgets/chipList/ui/ChipList";
import {
  GetAgreementTypesData,
  getAgreementTypesRequests,
  AGREEMENTS_PROGRESS_STATE,
} from "@/entities/collaboration";
import { FabButton, TabList, mobileCtaPadding } from "@/shared";

export default function CollaborationPage() {
  const router = useRouter();

  const TAB_TO_PROGRESS_STATE = useMemo(
    () =>
      ({
        전체: undefined,
        모집중: AGREEMENTS_PROGRESS_STATE.RECRUITING,
        진행중: AGREEMENTS_PROGRESS_STATE.STARTING,
        완료: AGREEMENTS_PROGRESS_STATE.COMPLETED,
      } as Record<string, AGREEMENTS_PROGRESS_STATE | undefined>),
    []
  );

  const SORT_MAP = useMemo(
    () =>
      ({
        최신순: "CREATED_AT:DESC",
        인기순: "CREATED_AT:ASC",
      } as Record<string, "CREATED_AT:DESC" | "CREATED_AT:ASC">),
    []
  );

  const [agreementTypes, setAgreementTypes] = useState<GetAgreementTypesData[]>(
    []
  );
  const [selectedTab, setSelectedTab] = useState("전체");
  const [selectedAgreementTypeId, setSelectedAgreementTypeId] = useState<
    number | undefined
  >(undefined);
  const [selectedSort, setSelectedSort] = useState("최신순");
  const [selectedChipValue, setSelectedChipValue] = useState<
    string | undefined
  >(undefined); // New state for selected chip value

  const [isSearchMode, setIsSearchMode] = useState(false);
  const searchParams = useSearchParams(); // Initialize useSearchParams
  const [searchQuery, setSearchQuery] = useState("");
  const [submittedSearchQuery, setSubmittedSearchQuery] = useState("");

  const [isScrolled, setIsScrolled] = useState(false);
  const headerAndFilterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initialAgreementsTypeId = searchParams.get("agreementsTypeId");
    let initialTypeId: number | undefined = undefined;

    if (initialAgreementsTypeId) {
      initialTypeId = parseInt(initialAgreementsTypeId, 10);
      setSelectedAgreementTypeId(initialTypeId);
    }

    getAgreementTypesRequests({
      page: 1,
      take: 10,
    }).then((res) => {
      setAgreementTypes(res.data);
      if (initialTypeId !== undefined) {
        const selectedType = res.data.find((type) => type.id === initialTypeId);
        if (selectedType) {
          setSelectedChipValue(selectedType.value);
        }
      }
    });
  }, [searchParams]); // Added searchParams to dependencies

  // 스크롤 감지 로직 (ESLint 경고 수정됨)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsScrolled(!entry.isIntersecting);
      },
      { rootMargin: "-1px 0px 0px 0px", threshold: 0 }
    );

    // ESLint 경고 해결: effect 내부에서 ref.current를 변수에 할당하여 사용
    const element = headerAndFilterRef.current;

    if (element) {
      observer.observe(element);
    }

    return () => {
      // cleanup 함수에서도 동일한 변수 사용
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []); // 의존성 배열은 비어있는 것이 맞습니다.

  const handleAgreementTypeClick = (chipValue: string | undefined) => {
    const newTypeId = chipValue
      ? agreementTypes.find((type) => type.value === chipValue)?.id === 0
        ? undefined
        : agreementTypes.find((type) => type.value === chipValue)?.id
      : undefined;
    setSelectedAgreementTypeId(newTypeId);
    setSelectedChipValue(chipValue); // Update selected chip value
    updateUrlParams(selectedTab, newTypeId, selectedSort, submittedSearchQuery);
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "Enter") {
      setSubmittedSearchQuery(searchQuery);
      setIsSearchMode(false);
      updateUrlParams(
        selectedTab,
        selectedAgreementTypeId,
        selectedSort,
        searchQuery
      );
    }
  };

  const handleSearchClick = () => {
    setIsSearchMode(true);
    setSearchQuery(submittedSearchQuery);
  };

  const handleCloseSearch = () => {
    setIsSearchMode(false);
    setSearchQuery("");
    setSubmittedSearchQuery(""); // Clear submitted search query
    updateUrlParams(selectedTab, selectedAgreementTypeId, selectedSort, "");
  };

  // Function to update URL parameters
  const updateUrlParams = useCallback(
    (
      tab: string,
      agreementTypeId: number | undefined,
      sort: string,
      search: string
    ) => {
      const newSearchParams = new URLSearchParams();
      if (tab !== "전체") {
        newSearchParams.set("progressState", TAB_TO_PROGRESS_STATE[tab] || "");
      }
      if (agreementTypeId !== undefined) {
        newSearchParams.set("agreementsTypeId", agreementTypeId.toString());
      }
      if (sort !== "최신순") {
        newSearchParams.set("sort", SORT_MAP[sort] || "");
      }
      if (search) {
        newSearchParams.set("search", search);
      }
      router.replace(`?${newSearchParams.toString()}`); // Removed shallow: true as it's not supported in App Router
    },
    [router, TAB_TO_PROGRESS_STATE, SORT_MAP]
  );

  const filterKey = `${selectedTab}-${
    selectedAgreementTypeId || "all"
  }-${selectedSort}-${submittedSearchQuery}`;

  return (
    <div className="relative flex flex-col h-screen bg-gray-100">
      {/* 1. 스크롤 시 나타나는 고정 헤더 */}
      {isScrolled && (
        <div className="w-full absolute top-0 left-0 right-0 z-20 bg-white shadow-sm">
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
                title="우리동네 소상팩"
                onSearchClick={handleSearchClick}
                onChatClick={() => router.push("/chat")}
              />
            )}
          </div>
        </div>
      )}

      {/* 2. 실제 스크롤되는 콘텐츠 영역 */}
      <div
        className={`flex-1 overflow-y-auto scrollbar-hidden ${mobileCtaPadding}`}
      >
        {/* 2a. 기존 헤더와 필터 영역 (관찰 대상) */}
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
                title="우리동네 소상팩"
                onSearchClick={handleSearchClick}
                onChatClick={() => router.push("/chat")}
              />
            )}
          </div>
          <TabList
            tabs={["전체", "모집중", "진행중", "완료"]}
            selected={["전체", "모집중", "진행중", "완료"].indexOf(selectedTab)}
            onChange={(index) => {
              const newTab = ["전체", "모집중", "진행중", "완료"][index];
              setSelectedTab(newTab);
              updateUrlParams(
                newTab,
                selectedAgreementTypeId,
                selectedSort,
                submittedSearchQuery
              );
            }}
          />
          <div className="flex flex-col gap-4 px-4 py-4">
            <p className="text-title text-gray-900">
              {selectedTab}
              <span> 소상팩</span>
            </p>
            <div className="flex items-start gap-2 overflow-x-auto scrollbar-hidden whitespace-nowrap pb-1">
              <div className="flex-shrink-0 ">
                <ChipList
                  chipList={agreementTypes.map((item) => item.value)}
                  onChipClick={handleAgreementTypeClick}
                  selected={selectedChipValue} // Pass selected chip value
                />
              </div>
              <div className=" flex-shrink-0">
                <ChipList
                  dropdown={["최신순", "인기순"]}
                  chipList={[]}
                  onChipClick={(dropdownItem) => {
                    if (dropdownItem) {
                      setSelectedSort(dropdownItem);
                      updateUrlParams(
                        selectedTab,
                        selectedAgreementTypeId,
                        dropdownItem,
                        submittedSearchQuery
                      );
                    }
                  }}
                  onDropdownItemClick={(dropdownItem) => {
                    setSelectedSort(dropdownItem);
                    updateUrlParams(
                      selectedTab,
                      selectedAgreementTypeId,
                      dropdownItem,
                      submittedSearchQuery
                    );
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* 2b. 소상팩 목록 */}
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

      {/* 3. FAB 버튼 */}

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

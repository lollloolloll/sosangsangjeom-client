"use client";
import { useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";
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
  useEffect(() => {
    getAgreementTypesRequests({
      page: 1,
      take: 10,
    }).then((res) => {
      setAgreementTypes(res.data);
    });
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
    <div className="flex flex-col h-screen">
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
        <div className="flex items-start gap-2 overflow-x-auto whitespace-nowrap">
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

      <CollaborationList
        key={filterKey}
        filters={{
          progressState: TAB_TO_PROGRESS_STATE[selectedTab],
          agreementsTypeId: selectedAgreementTypeId,
          sort: SORT_MAP[selectedSort],
          search: submittedSearchQuery,
        }}
      />

      <div className="absolute bottom-24 right-4 z-30">
        <FabButton onClick={() => router.push("/collaborations/new")} />
      </div>
    </div>
  );
}

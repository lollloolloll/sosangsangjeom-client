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
    전체: undefined, // '전체'는 progressState 파라미터를 보내지 않도록 undefined로 설정
    모집중: AGREEMENTS_PROGRESS_STATE.RECRUITING,
    진행중: AGREEMENTS_PROGRESS_STATE.STARTING,
    완료: AGREEMENTS_PROGRESS_STATE.COMPLETED,
  };

  const SORT_MAP: Record<string, "CREATED_AT:DESC" | "CREATED_AT:ASC"> = {
    최신순: "CREATED_AT:DESC",
    인기순: "CREATED_AT:ASC", // TODO: '인기순'에 대한 정확한 API 파라미터 확인 필요 (임시로 ASC 설정)
  };

  const [selectedTab, setSelectedTab] = useState("전체");
  const [selectedAgreementTypeId, setSelectedAgreementTypeId] = useState<
    number | undefined
  >(undefined);
  const [selectedSort, setSelectedSort] = useState("최신순");

  const [agreementTypes, setAgreementTypes] = useState<GetAgreementTypesData[]>(
    []
  );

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

  const filterKey = `${selectedTab}-${
    selectedAgreementTypeId || "all"
  }-${selectedSort}`;

  return (
    <div className="flex flex-col h-screen">
      <div className="pl-4 pr-2 flex items-center space-x-2">
        <Header
          variant="default"
          title="우리동네 협업"
          onSearchClick={() => {}}
          onChatClick={() => {}}
        />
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
        }}
      />

      <div className="absolute bottom-24 right-4 z-30">
        <FabButton onClick={() => router.push("/collaborations/new")} />
      </div>
    </div>
  );
}

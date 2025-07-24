"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AdditionalInfoTab,
  EssentialInfoTab,
  OperatingHoursTab,
} from "@/views/mypage";
import Header from "@/widgets/header/ui/Header";
import { TabList } from "@/shared";

export default function EditPage() {
  const router = useRouter();

  const [selectedTab, setSelectedTab] = useState(0);

  return (
    <div className="h-screen overflow-auto w-full bg-gray-100 pb-24">
      {/* 헤더 */}
      <Header
        variant="back"
        className="px-2"
        currentStep="내 정보 수정"
        onBackClick={() => {
          router.back();
        }}
      />

      <TabList
        tabs={["필수정보", "영업시간/휴무일", "부가정보"]}
        selected={selectedTab}
        onChange={(index) => setSelectedTab(index)}
      />

      {/* 탭 - 필수정보 */}
      {selectedTab === 0 && <EssentialInfoTab />}

      {/* 탭 - 영업시간/휴무일 */}
      {selectedTab === 1 && <OperatingHoursTab />}

      {/* 탭 - 부가정보 */}
      {selectedTab === 2 && <AdditionalInfoTab />}
    </div>
  );
}

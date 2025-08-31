"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AdditionalInfoTab,
  EssentialInfoTab,
  OperatingHoursTab,
} from "@/views/mypage";
import Header from "@/widgets/header/ui/Header";
import { TabList } from "@/shared";
import { useUserStore } from "@/entities/user";
import { useStoreEditStore } from "@/entities/store/";
import toast from "react-hot-toast";

export default function EditPage() {
  const router = useRouter();

  const { user, isLoading } = useUserStore();
  const { initializeStore } = useStoreEditStore();
  const [selectedTab, setSelectedTab] = useState(0);

  useEffect(() => {
    if (isLoading) {
      return;
    }

    if (!user) {
      toast.error("로그인이 필요한 서비스예요. 로그인 후 다시 시도해 주세요.");
      router.replace("/login");
      return;
    }

    if (!user.store || user.store.length === 0) {
      if (user.role === "USER") {
        toast("상점 등록 요청이 완료되었어요. 관리자 승인 대기 중입니다.", {
          icon: "⏳",
        });
        router.replace("/");
        return;
      } else if (user.role === "SOCIAL_GUEST") {
        toast("마이페이지를 이용하려면 상점 등록이 필요해요!", { icon: "🏪" });
        router.replace("/signup");
        return;
      }
    }

    if (user?.store?.[0]) {
      initializeStore(user.store[0]);
    }
  }, [isLoading, user, router, initializeStore]);

  const store = user?.store?.[0];

  if (isLoading || !user || !store) {
    return <p className="p-4">불러오는 중...</p>;
  }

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
      {selectedTab === 0 && <EssentialInfoTab store={store} />}

      {/* 탭 - 영업시간/휴무일 */}
      {selectedTab === 1 && <OperatingHoursTab store={store} />}

      {/* 탭 - 부가정보 */}
      {selectedTab === 2 && <AdditionalInfoTab />}
    </div>
  );
}

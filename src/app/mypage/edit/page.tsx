"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  // AdditionalInfoTab,
  EssentialInfoTab,
  // OperatingHoursTab,
} from "@/views/mypage";
import Header from "@/widgets/header/ui/Header";
import { TabList } from "@/shared";
import { useUserStore } from "@/entities/user";
import { updateStore, useStoreEditStore } from "@/entities/store/";
import toast from "react-hot-toast";

export default function EditPage() {
  const router = useRouter();
  const [selectedTab, setSelectedTab] = useState(0);
  const [isSaving, setIsSaving] = useState(false);

  const { user, isLoading, fetchUser } = useUserStore();
  const {
    initializeStore,
    reset,
    getUpdatePayload,
    id: storeId,
  } = useStoreEditStore();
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

    return () => {
      reset(); // 페이지를 벗어날 때 스토어 상태 초기화
    };
  }, [isLoading, user, router, initializeStore, reset]);

  const handleSave = async () => {
    if (!storeId) {
      toast.error("상점 정보를 찾을 수 없습니다.");
      return;
    }
    setIsSaving(true);
    try {
      const payload = getUpdatePayload();
      await updateStore(storeId, payload);
      await fetchUser(); // Re-fetch user data to update the store information
      toast.success("상점 정보가 성공적으로 수정되었습니다.");
      router.back();
    } catch (error) {
      console.error("Failed to save store info:", error);
      toast.error("정보 수정에 실패했습니다.");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading || !user || !user.store?.[0]) {
    return <p className="p-4">불러오는 중...</p>;
  }

  return (
    <div className="h-screen overflow-auto scrollbar-hidden w-full bg-gray-100 pb-24">
      <Header
        variant="editMyPage"
        actionText={isSaving ? "저장 중..." : "저장"}
        onActionClick={handleSave}
        isActionDisabled={isSaving}
        className="px-2"
        currentStep="내 정보 수정"
        onBackClick={() => router.back()}
      />

      <TabList
        tabs={["필수정보"]}
        selected={selectedTab}
        onChange={(index) => setSelectedTab(index)}
      />

      {selectedTab === 0 && <EssentialInfoTab />}
      {/* {selectedTab === 1 && <OperatingHoursTab />} */}
      {/* {selectedTab === 2 && <AdditionalInfoTab />} */}
    </div>
  );
}

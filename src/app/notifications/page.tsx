"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/widgets/header/ui/Header";
import {
  useInfiniteNotificationsRequests,
  AlertBox,
  NOTIFICATION_TAP_CATEGORY,
} from "@/entities/notification";
import { FabButton, mobileCtaPadding, TabList } from "@/shared";

const TAB_CONFIG = [
  { label: "전체", category: NOTIFICATION_TAP_CATEGORY.ALL, typeId: 0 },
  { label: "공지", category: NOTIFICATION_TAP_CATEGORY.NOTICE, typeId: 1 },
  { label: "꿀팁", category: NOTIFICATION_TAP_CATEGORY.TIP, typeId: 2 },
  { label: "활동", category: NOTIFICATION_TAP_CATEGORY.ACTIVITY, typeId: 3 },
];

export default function NotificationsPage() {
  const router = useRouter();
  const [selectedTabIndex, setSelectedTabIndex] = useState(0);

  const selectedTabInfo = TAB_CONFIG[selectedTabIndex];
  const typeId = selectedTabInfo.typeId;

  const filters = {
    tap: NOTIFICATION_TAP_CATEGORY.ALL,
    infoAlarmTypeId: typeId === 0 ? undefined : typeId,
  };
  const { data, isLoading, isEmpty, triggerRef, scrollContainerRef } =
    useInfiniteNotificationsRequests(filters, typeId); // Pass selectedTab as the key

  return (
    <div className="w-full flex flex-col h-screen">
      <div className="pl-4 pr-2 flex items-center space-x-2">
        <Header
          variant="alert"
          title="알림"
          onSettingClick={() => {
            router.push("/mypage/settings");
          }}
        />
      </div>
      <TabList
        tabs={TAB_CONFIG.map((tab) => tab.label)}
        selected={selectedTabIndex}
        onChange={setSelectedTabIndex}
      />

      {/* 메인 컨텐츠 영역 (스크롤 가능) */}
      <div
        ref={scrollContainerRef} // 스크롤 컨테이너 ref 연결
        className={`relative flex-grow overflow-y-auto p-4 ${mobileCtaPadding} `} // 남은 공간 채우고 스크롤 적용
      >
        {isLoading && data.length === 0 && (
          <div className="flex justify-center items-center h-full">
            <p>불러오는 중...</p>
          </div>
        )}
        {isEmpty && !isLoading && (
          <div className="flex justify-center items-center h-full">
            <p className="text-gray-500">알림이 없습니다.</p>
          </div>
        )}

        <div className="flex flex-col gap-1">
          {data.filter(Boolean).map((notification) => {
            const tabInfo = TAB_CONFIG.find(
              (config) => config.label === notification.infoAlarmType?.value
            );
            const categoryForAlertBox =
              tabInfo?.category || NOTIFICATION_TAP_CATEGORY.ALL;

            const handleAlertClick = () => {
              let path = "";
              if (notification.postId) {
                path = `/posts/${notification.postId}`;
              } else if (notification.agreementId) {
                path = `/collaborations/${notification.agreementId}`;
              }

              if (path) {
                router.push(path);
              }
            };

            return (
              <AlertBox
                key={notification.id}
                title={notification.title}
                content={notification.description}
                category={categoryForAlertBox}
                isUnread={!notification.isRead}
                timeAgo={notification.createdAt}
                onItemClick={handleAlertClick} // 수정된 핸들러 연결
              />
            );
          })}
        </div>

        <div ref={triggerRef} className="h-10 flex justify-center items-center">
          {isLoading && data.length > 0 && <p>불러오는 중...</p>}
        </div>
      </div>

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

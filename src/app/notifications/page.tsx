"use client";
import React, { useState } from "react";
import Header from "@/widgets/header/ui/Header";
import {
  useInfiniteNotificationsRequests,
  AlertBox,
  NOTIFICATION_TAP_CATEGORY,
} from "@/entities/notification";
import { TabList } from "@/shared";

const tabLabels = ["전체", "공지", "꿀팁", "활동"];

const TAP_TO_CATEGORY: Record<string, NOTIFICATION_TAP_CATEGORY> = {
  전체: NOTIFICATION_TAP_CATEGORY.ALL,
  공지: NOTIFICATION_TAP_CATEGORY.NOTICE,
  꿀팁: NOTIFICATION_TAP_CATEGORY.TIP,
  활동: NOTIFICATION_TAP_CATEGORY.ACTIVITY,
};

const CATEGORY_TO_TAP: Record<NOTIFICATION_TAP_CATEGORY, string> = {
  [NOTIFICATION_TAP_CATEGORY.ALL]: "전체",
  [NOTIFICATION_TAP_CATEGORY.NOTICE]: "공지",
  [NOTIFICATION_TAP_CATEGORY.TIP]: "꿀팁",
  [NOTIFICATION_TAP_CATEGORY.ACTIVITY]: "활동",
};

export default function NotificationsPage() {
  const [selectedTab, setSelectedTab] = useState<NOTIFICATION_TAP_CATEGORY>(
    NOTIFICATION_TAP_CATEGORY.ALL
  );
  const { data, isLoading, isEmpty, triggerRef, scrollContainerRef } =
    useInfiniteNotificationsRequests({ tap: selectedTab }, selectedTab); // Pass selectedTab as the key
  return (
    <div className="w-full flex flex-col h-screen">
      <div className="pl-4 pr-2 flex items-center space-x-2">
        <Header variant="alert" title="알림" onSettingClick={() => {}} />
      </div>
      <TabList
        tabs={tabLabels}
        selected={tabLabels.indexOf(CATEGORY_TO_TAP[selectedTab])}
        onChange={(index) => setSelectedTab(TAP_TO_CATEGORY[tabLabels[index]])}
      />

      {/* 메인 컨텐츠 영역 (스크롤 가능) */}
      <div
        ref={scrollContainerRef} // 스크롤 컨테이너 ref 연결
        className="relative flex-grow overflow-y-auto p-4 pb-20" // 남은 공간 채우고 스크롤 적용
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
          {data.filter(Boolean).map((notification) => (
            <AlertBox
              key={notification.id}
              title={notification.title}
              content={notification.description}
              category={
                TAP_TO_CATEGORY[notification.infoAlarmType?.value || ""]
              }
              isUnread={!notification.isRead} // isUnread는 isRead의 반대
              timeAgo={notification.createdAt}
            />
          ))}
        </div>

        <div ref={triggerRef} className="h-10 flex justify-center items-center">
          {isLoading && data.length > 0 && <p>불러오는 중...</p>}
        </div>
      </div>
    </div>
  );
}

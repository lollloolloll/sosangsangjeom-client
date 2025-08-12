"use client";
import React, { useState } from "react";
import Header from "@/widgets/header/ui/Header";
import {
  useInfiniteNotificationsRequests,
  AlertBox,
  NOTIFICATION_TAP_CATEGORY,
} from "@/entities/notification";
import { TabList } from "@/shared";

export default function NotificationsPage() {
  const TAP_TO_CATEGORY: Record<string, NOTIFICATION_TAP_CATEGORY | undefined> =
    {
      전체: NOTIFICATION_TAP_CATEGORY.ALL,
      공지: NOTIFICATION_TAP_CATEGORY.NOTIFICATION,
      꿀팁: NOTIFICATION_TAP_CATEGORY.TIP,
      활동: NOTIFICATION_TAP_CATEGORY.ACTIVITY,
    };

  const [selectedTab, setSelectedTab] =
    useState<NOTIFICATION_TAP_CATEGORY>("전체");
  const { data, isLoading, isEmpty, triggerRef, scrollContainerRef } =
    useInfiniteNotificationsRequests({ tap: TAP_TO_CATEGORY[selectedTab] });
  return (
    <div className="w-full flex flex-col h-screen">
      <div className="pl-4 pr-2 flex items-center space-x-2">
        <Header variant="alert" title="알림" onSettingClick={() => {}} />
      </div>
      <TabList
        tabs={["전체", "공지", "꿀팁", "활동"]}
        selected={["전체", "공지", "꿀팁", "활동"].indexOf(selectedTab)}
        onChange={(index) =>
          setSelectedTab(["전체", "공지", "꿀팁", "활동"][index])
        }
      />

      {/* 메인 컨텐츠 영역 (스크롤 가능) */}
      <div
        ref={scrollContainerRef} // 스크롤 컨테이너 ref 연결
        className="relative flex-grow overflow-y-auto p-4" // 남은 공간 채우고 스크롤 적용
      >
        {isEmpty && !isLoading && (
          <div className="flex justify-center items-center h-full">
            <p className="text-gray-500">알림이 없습니다.</p>
          </div>
        )}

        <div className="flex flex-col gap-1">
          {data.map((notification) => (
            <AlertBox
              key={notification.id}
              description={notification.description}
              category={
                notification.infoAlarmCategory
                  ?.value as NOTIFICATION_TAP_CATEGORY
              }
              isUnread={!notification.isRead} // isUnread는 isRead의 반대
              timeAgo={notification.createdAt}
            />
          ))}
        </div>

        <div ref={triggerRef} className="h-10 flex justify-center items-center">
          {isLoading && <p>불러오는 중...</p>}
        </div>
      </div>
    </div>
  );
}

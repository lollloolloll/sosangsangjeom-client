"use client";
import React from "react";
import Header from "@/widgets/header/ui/Header";
import AlertBox from "@/entities/notification/ui/AlertBox";
import { useInfiniteNotificationsRequests } from "@/entities/notification/model/useInfiniteNotificationsRequests";

export default function NotificationsPage() {
  const { data, isLoading, isEmpty, triggerRef, scrollContainerRef } =
    useInfiniteNotificationsRequests();

  return (
    <div className="flex flex-col h-screen">
      <div className="pl-4 pr-2 flex items-center space-x-2">
        <Header
          variant="default"
          title="알림"
          onSearchClick={() => {}}
          onChatClick={() => {}}
        />
      </div>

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

        <div className="flex flex-col gap-4">
          {data.map((notification) => (
            <AlertBox
              key={notification.id}
              title={notification.title}
              body={notification.body}
              category={notification.category}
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

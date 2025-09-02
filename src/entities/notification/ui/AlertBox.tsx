import React from "react";
import { NOTIFICATION_TAP_CATEGORY } from "../types";
import { NOTIFICATION_CATEGORY_META } from "../constatns";

interface IAlertBoxProps {
  title: string;
  content: string;
  category: NOTIFICATION_TAP_CATEGORY;
  isUnread: boolean;
  timeAgo: string;
  onItemClick: () => void;
}

export default function AlertBox({
  title,
  content,
  category,
  isUnread,
  timeAgo,
  onItemClick,
}: IAlertBoxProps) {
  let alertBoxStyle: string;

  if (isUnread) {
    alertBoxStyle = "bg-Chateau-Green-100 border-gray-300";
  } else {
    alertBoxStyle = "bg-white border-gray-300";
  }

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const targetDate = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate()
    );

    const diffTime = today.getTime() - targetDate.getTime();
    const diffDays = diffTime / (1000 * 60 * 60 * 24);

    if (diffDays === 0) {
      return "오늘";
    }
    if (diffDays > 0 && diffDays <= 7) {
      return `${diffDays}일 전`;
    }
    return `${date.getMonth() + 1}월 ${date.getDate()}일`;
  };

  return (
    <div
      className={`p-4 w-full border rounded-lg flex flex-col gap-2 cursor-pointer ${alertBoxStyle}`}
      onClick={onItemClick}
    >
      <div className="flex justify-between items-center">
        <span className="text-callout font-bold text-Chateau-Green-400">
          {NOTIFICATION_CATEGORY_META[category]?.label ?? "알 수 없음"}
        </span>
        <span className="text-callout text-gray-500">
          {formatTimeAgo(timeAgo)}
        </span>
      </div>
      <span className="text-headline text-gray-900">{title}</span>
      <div className="flex flex-col gap-1">
        <h3 className="text-callout text-gray-700">{content}</h3>
      </div>
    </div>
  );
}

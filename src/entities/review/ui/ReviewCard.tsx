"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Star from "@icons/review_star.svg";
import { Avatar } from "@/shared";

interface IReviewCardProps {
  profileImageUrl?: string;
  name: string;
  rating: number; // 1~5
  content: string;
  date?: string;
}

export default function ReviewCard({
  profileImageUrl,
  name,
  rating,
  content,
  date,
}: IReviewCardProps) {
  const [showAll, setShowAll] = useState(false);
  const [isOverflowed, setIsOverflowed] = useState(false);
  const contentRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = contentRef.current;
    if (el) {
      const isOverflowing = el.scrollHeight > el.clientHeight + 2;
      setIsOverflowed(isOverflowing);
    }
  }, [content]);

  const formatTimeAgo = (dateString: string) => {
    if (!dateString || dateString.trim() === "") return null;

    try {
      const date = new Date(dateString);

      // 유효하지 않은 날짜인 경우
      if (isNaN(date.getTime())) return null;

      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const targetDate = new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
      );

      const diffTime = today.getTime() - targetDate.getTime();
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 0) {
        return "오늘";
      }
      if (diffDays > 0 && diffDays <= 7) {
        return `${diffDays}일 전`;
      }
      return `${date.getMonth() + 1}월 ${date.getDate()}일`;
    } catch {
      return null;
    }
  };

  const formattedDate = date ? formatTimeAgo(date) : null;

  const handleContentClick = () => {
    if (!showAll && isOverflowed) {
      setShowAll(true);
    }
  };

  return (
    <div className="flex flex-col gap-3 px-4 pt-4 pb-6 border-b border-gray-300">
      {/* 상단 정보 */}
      <div className="flex items-center gap-2">
        {profileImageUrl ? (
          <Image
            src={profileImageUrl}
            alt={name}
            width={48}
            height={48}
            className="rounded-full"
          />
        ) : (
          <Avatar type="user" size="md" />
        )}

        <div className="w-full flex flex-col gap-[0.125rem]">
          <div className="w-full flex flex-row items-center justify-between">
            <p className="text-body font-bold text-gray-700">{name}</p>
          </div>
          {/* 별점 */}
          <div className="flex gap-[2px]">
            {[1, 2, 3, 4, 5].map((i) => (
              <span key={i}>
                {i <= rating ? (
                  <Star className="text-Wild-Watermelon-500" />
                ) : (
                  <Star className="text-[#D9D9D9]" />
                )}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 내용 */}
      <div className="cursor-pointer select-none" onClick={handleContentClick}>
        <p
          ref={contentRef}
          className={`text-callout text-gray-700 whitespace-pre-wrap ${
            !showAll ? "line-clamp-3" : ""
          }`}
        >
          {content}
        </p>

        {/* "더보기"는 시각적으로만 보여줌 */}
        {!showAll && isOverflowed && (
          <span className="text-callout text-gray-500 ">더보기</span>
        )}
      </div>

      {/* 날짜가 있을 때만 표시 */}
      {formattedDate && (
        <p className="text-callout text-gray-500">{formattedDate}</p>
      )}
    </div>
  );
}

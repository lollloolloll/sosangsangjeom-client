"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Star from "@icons/review_star.svg";
import { Avatar, Tag } from "@/shared";

interface IReviewCardProps {
  profileImageUrl?: string;
  name: string;
  rating: number; // 1~5
  content: string;
  date: string;
  isCollaboration: boolean;
}

export default function ReviewCard({
  profileImageUrl,
  name,
  rating,
  content,
  date,
  isCollaboration,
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
            {/* 태그 */}
            {isCollaboration ? (
              <Tag variant="default" color="green">
                협업후기
              </Tag>
            ) : (
              <Tag variant="default" color="gray">
                방문후기
              </Tag>
            )}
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
      <div
        className="cursor-pointer select-none"
        onClick={() => {
          if (!showAll && isOverflowed) {
            setShowAll(true);
          }
        }}
      >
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
          <span className="text-callout text-gray-500">더보기</span>
        )}
      </div>

      <p className="text-callout text-gray-500">{date}</p>
    </div>
  );
}

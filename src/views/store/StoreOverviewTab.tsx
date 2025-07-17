"use client";

import Arrow from "@icons/16/arrow-right.svg";
import Location from "@icons/16/location.svg";
import { useRouter } from "next/navigation";

import { ReviewCard } from "@/entities/review";
import { StoreData } from "@/entities/store";
import { CollaborationListItem } from "@/entities/collaboration";
import { Chip, copyToClipboard } from "@/shared";

interface Props {
  store: StoreData;
}

export default function StoreOverviewTab({ store }: Props) {
  const router = useRouter();

  const externalLinks: { label: string; href: string }[] = [
    store.instagramLink
      ? { label: "인스타그램", href: store.instagramLink }
      : null,
    store.naverPlaceLink
      ? { label: "네이버지도", href: store.naverPlaceLink }
      : null,
    store.homepageLink ? { label: "홈페이지", href: store.homepageLink } : null,
    store.naverBlogLink ? { label: "블로그", href: store.naverBlogLink } : null,
  ].filter((link): link is { label: string; href: string } => Boolean(link));

  return (
    <div className="w-full bg-white">
      {/* 기본 정보 */}
      <div className="flex flex-col gap-2 px-4 py-6 text-body text-gray-700 border-b border-gray-300">
        <p className="flex gap-3 items-center">
          <Location />
          <span>{store.address}</span>
          <span
            className="text-callout text-gray-500 underline"
            onClick={() =>
              copyToClipboard(store.address ? store.address : "주소")
            }
          >
            복사
          </span>
        </p>
        <p className="flex gap-3 items-center">
          <Location />
          <span>{store.businessHours}</span>
        </p>
        <p className="flex gap-3 items-center">
          <Location />
          <span>{store.phone}</span>
        </p>
        <div className="flex gap-[0.125rem] text-body text-gray-500 flex-wrap">
          {externalLinks.map((link, index) => (
            <div key={link.href} className="flex items-center gap-[0.125rem]">
              {index > 0 && <span className="text-gray-400">·</span>}
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                {link.label}
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* 소개 */}
      <p className="px-4 mt-5 mb-3 text-title font-bold text-gray-900">소개</p>
      <p className="line-clamp-3 px-4 mt-4 mb-8 text-body text-gray-600">
        {store.content}
      </p>

      {/* 협업 목록 - 3개까지만 보여줌
      <p className="px-4 pt-5 pb-3 text-title font-bold text-gray-900 border-t border-gray-300">
        진행 중인 협업
      </p>

      <div className="flex flex-col gap-2">
        {store.agreements.slice(0, 3).map((agreement) => (
          <CollaborationListItem
            key={agreement.id}
            thumbnailUrl={agreement.thumbnailUrl}
            title={agreement.title}
            category={agreement.category}
            progressState={agreement.progressState}
            participantThumbnailUrls={agreement.participantThumbnailUrls}
            participantCount={agreement.participantCount}
            onClick={() => {
              // 예: 상세 페이지 이동
              router.push(`/agreements/${agreement.id}`);
            }}
          />
        ))}
      </div>

      {store.agreements.length > 3 && (
        <button
          className="w-full flex flex-row items-center justify-center gap-1 p-4 pb-6 text-callout font-bold text-gray-500 border-b border-gray-300"
          onClick={() => router.push(`/${store.storeId}/collaborations/`)}
        >
          협업 더보기
          <Arrow className="-rotate-90" />
        </button>
      )} */}

      {/* 후기 */}
      <p className="px-4 mt-5 mb-3 text-title font-bold text-gray-900">후기</p>
      <div className="flex gap-2 px-4 mt-1 mb-3">
        <Chip onClick={() => {}} dropdown>
          추천순
        </Chip>
        <Chip onClick={() => {}} dropdown>
          전체
        </Chip>
      </div>
      <ReviewCard
        name="김서연"
        rating={3}
        content="겨울 시즌 디저트 페어에 참여했는데, 정말 좋은 경험이었습니다. 다른 카페들과의 협업을 통해 새로운 아이디어도 없고, 고객들의 반응도 너무 좋았어요겨울 시즌 디저트 페어에 참여했는데, 정말 좋은 경험이었습니다. 다른 카페들과의 협업을 통해 새로운 아이디어도 없고, 고객들의 반응도 너무 좋았어요"
        date="3일전"
        isCollaboration={true}
      />
      <button className="w-full flex flex-row items-center justify-center gap-1 p-4 pb-6 text-callout font-bold text-gray-500 border-b border-gray-300">
        후기 더보기
        <Arrow className="-rotate-90" />
      </button>
    </div>
  );
}

"use client";

import { GetAgreementsUniqueData } from "@/entities/collaboration";
import { StoreProfileCard } from "@/entities/store";
import { copyToClipboard } from "@/shared";
import { useRouter } from "next/navigation";

interface Props {
  collaboration: GetAgreementsUniqueData;
}

export default function CollaborationOverviewTab({ collaboration }: Props) {
  const router = useRouter();
  return (
    <div className="w-full bg-white">
      {/* 주최자 정보 */}
      <div className="flex flex-col px-4 py-5 gap-6 border-b border-gray-300">
        <p className="text-title text-gray-900 font-bold py-1">주최자 정보</p>
        {/* 임시 */}
        <StoreProfileCard
          thumbnailUrl={collaboration.requestStore.thumbnail ?? undefined}
          storeName={collaboration.requestStore.name}
          category={
            collaboration.requestStore.infoStoreCategory?.[0]?.value ?? ""
          }
          address={collaboration.requestStore.address}
          isHost
          onClick={() => router.push(`/store/${collaboration.requestStore.id}`)}
        />
      </div>

      {/* 참여 상점 */}
      <div className="flex flex-col pl-4 py-5 gap-6 border-b border-gray-300">
        <p className="text-title text-gray-900 font-bold py-1">참여 상점</p>
        <div className="flex gap-2 w-full overflow-auto scrollbar-hidden pr-4">
          {collaboration.agreementsParticipant?.map((participant, index) => (
            <StoreProfileCard
              key={participant.participantStore?.id || index}
              thumbnailUrl={
                participant.participantStore?.thumbnail ?? undefined
              }
              storeName={participant.participantStore?.name || "참여 상점"}
              category={
                participant.participantStore?.infoStoreCategory?.[0]?.value ||
                ""
              }
              onClick={() =>
                router.push(`/store/${participant.participantStore?.id}`)
              }
            />
          ))}
        </div>
      </div>

      {/* 협업 내용 */}
      <div className="flex flex-col px-4 pt-5 pb-7 gap-7 border-b border-gray-300">
        <p className="text-title text-gray-900 font-bold py-1">협업 내용</p>
        <p className="text-body text-gray-700 break-keep whitespace-pre-line">
          {collaboration.contentHtml}
        </p>
      </div>

      {/* 협업 방식 */}
      <div className="flex flex-col px-4 pt-5 pb-7 gap-7 border-b border-gray-300">
        <p className="text-title text-gray-900 font-bold py-1">협업 방식</p>
        <div className="min-w-[12.5rem] flex items-center gap-4 p-4 rounded-lg bg-gray-200">
          <div className="flex flex-col gap-1">
            {/* 임시 */}
            <p className="text-headline font-bold text-gray-900">
              {collaboration.agreementsType?.value ?? ""}
            </p>
            <p className="text-callout text-gray-700">
              {collaboration.agreementsType?.description ?? ""}
            </p>
          </div>
        </div>
      </div>

      {/* 혜택 */}
      <div className="flex flex-col px-4 pt-5 pb-7 gap-7 border-b border-gray-300">
        <p className="text-title text-gray-900 font-bold py-1">혜택</p>
        {/* 임시 */}
        <div className="flex flex-col gap-2">
          <div className="max-w-fit px-2 py-1 rounded-[0.25rem] bg-gray-200">
            <p className="text-callout text-gray-700">
              지역 내 브랜드 인지도가 높아져요
            </p>
          </div>
          <div className="max-w-fit px-2 py-1 rounded-[0.25rem] bg-gray-200">
            <p className="text-callout text-gray-700">
              매출이 증가할 수 있어요
            </p>
          </div>
          <div className="max-w-fit px-2 py-1 rounded-[0.25rem] bg-gray-200">
            <p className="text-callout text-gray-700">
              새로운 고객층을 확보할 수 있어요
            </p>
          </div>
        </div>
      </div>

      {/* 주최 가게 정보 */}
      <div className="flex flex-col px-4 pt-5 pb-8 gap-7 border-b border-gray-300">
        <p className="text-title text-gray-900 font-bold py-1">
          주최 가게 정보
        </p>
        <div className="flex flex-col justify-center gap-2 text-body text-gray-700">
          {/* 임시 */}
          {collaboration.requestStore.address && (
            <p className="flex gap-3 items-center">
              <span>📍</span>
              <span>{collaboration.requestStore.address}</span>
              <span
                className="text-callout text-gray-500 underline"
                onClick={() =>
                  copyToClipboard(collaboration.requestStore.address || "")
                }
              >
                복사
              </span>
            </p>
          )}

          {collaboration.requestStore.businessHours && (
            <p className="flex gap-3">
              <span>🕒</span>
              <span>{collaboration.requestStore.businessHours}</span>
            </p>
          )}

          {collaboration.requestStore.phone && (
            <p className="flex gap-3">
              <span>📞</span>
              <span>{collaboration.requestStore.phone}</span>
            </p>
          )}
          {/* <div className="flex gap-2 underline">
            {store?.snsLinks?.map((url, idx) => {
              const label = url.includes("instagram")
                ? "인스타그램"
                : url.includes("naver")
                ? "네이버지도"
                : `링크${idx + 1}`;

              return (
                <a
                  key={idx}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-3 hover:underline"
                >
                  <span>🌐</sapn> <span>{label}</span>
                </a>
              );
            })}
          </div> */}
        </div>
      </div>
    </div>
  );
}

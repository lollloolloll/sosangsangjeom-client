"use client";

import { Avatar, copyToClipboard } from "@/shared";

export default function CollaborationOverviewTab() {
  return (
    <div className="w-full bg-white">
      {/* 주최자 정보 */}
      <div className="flex flex-col px-4 py-5 gap-6 border-b border-gray-300">
        <p className="text-title text-gray-900 font-bold py-1">주최자 정보</p>
        {/* 상점 카드 */}
        <div className="min-w-[12.5rem] flex items-center gap-4 p-4 rounded-lg bg-gray-200">
          <Avatar type="user" size="md" />
          <div className="flex flex-col gap-1">
            <p className="text-headline font-bold text-gray-900">상점 이름</p>
            <p className="text-body text-gray-700">
              <span>도봉구</span>
              <span>설명</span>
            </p>
          </div>
        </div>
      </div>

      {/* 참여 상점 */}
      <div className="flex flex-col pl-4 py-5 gap-6 border-b border-gray-300">
        <p className="text-title text-gray-900 font-bold py-1">참여 상점</p>
        {/* 상점 카드 */}
        <div className="flex gap-2 w-full overflow-auto scrollbar-hidden">
          <div className="min-w-[12.5rem] flex items-center gap-4 p-4 rounded-lg bg-gray-200">
            <Avatar type="user" size="md" />
            <div className="flex flex-col gap-1">
              <p className="text-headline font-bold text-gray-900">상점 이름</p>
              <p className="text-body text-gray-700">
                <span>도봉구</span>
                <span>설명</span>
              </p>
            </div>
          </div>
          <div className="min-w-[12.5rem] flex items-center gap-4 p-4 rounded-lg bg-gray-200">
            <Avatar type="user" size="md" />
            <div className="flex flex-col gap-1">
              <p className="text-headline font-bold text-gray-900">상점 이름</p>
              <p className="text-body text-gray-700">
                <span>도봉구</span>
                <span>설명</span>
              </p>
            </div>
          </div>
          <div className="min-w-[12.5rem] flex items-center gap-4 p-4 rounded-lg bg-gray-200">
            <Avatar type="user" size="md" />
            <div className="flex flex-col gap-1">
              <p className="text-headline font-bold text-gray-900">상점 이름</p>
              <p className="text-body text-gray-700">
                <span>도봉구</span>
                <span>설명</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 협업 내용 */}
      <div className="flex flex-col px-4 pt-5 pb-7 gap-7 border-b border-gray-300">
        <p className="text-title text-gray-900 font-bold py-1">협업 내용</p>
        <p className="text-body text-gray-700 break-keep whitespace-pre-line">
          플라워샵과 콜라보 하실 케이크 가게 사장님 구합니다. 꽃+케이크 세트
          공동할인으로 판매하고 기념일 세트, SNS 이벤트 같이 준비해요 재밌게
          협업하고 장사하실 분 연락주세요!
        </p>
      </div>

      {/* 협업 방식 */}
      <div className="flex flex-col px-4 pt-5 pb-7 gap-7 border-b border-gray-300">
        <p className="text-title text-gray-900 font-bold py-1">협업 방식</p>
        <div className="min-w-[12.5rem] flex items-center gap-4 p-4 rounded-lg bg-gray-200">
          <div className="flex flex-col gap-1">
            <p className="text-headline font-bold text-gray-900">공동 할인</p>
            <p className="text-callout text-gray-700">협업 방식에 대한 설명</p>
          </div>
        </div>
      </div>

      {/* 혜택 */}
      <div className="flex flex-col px-4 pt-5 pb-7 gap-7 border-b border-gray-300">
        <p className="text-title text-gray-900 font-bold py-1">혜택</p>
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
        <div className="flex flex-col gap-2 text-body text-gray-700">
          <p>
            서울특별시 마포구 성미산로 116, 1층
            <span
              className="ml-3 text-callout text-gray-500 underline"
              onClick={() => copyToClipboard("주소")}
            >
              복사
            </span>
          </p>
          <p>11:00 ~ 21:00</p>
          <p>02-4534-1235</p>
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
                  className="hover:underline"
                >
                  {label}
                </a>
              );
            })}
          </div> */}
        </div>
      </div>

      {/* 협업 추천 */}
      <div className="flex flex-col px-4 pt-5 pb-7 gap-7 border-b border-gray-300">
        <p className="text-title text-gray-900 font-bold py-1">여긴 어때요?</p>
      </div>
    </div>
  );
}

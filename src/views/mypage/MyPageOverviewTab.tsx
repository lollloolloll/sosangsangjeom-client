"use client";

import { copyToClipboard, Thumbnail } from "@/shared";

export default function MyPageOverviewTab() {
  return (
    <div className="w-full bg-white">
      {/* 매장 사진 */}
      <div className="flex flex-col pl-4 py-5 gap-6 border-b border-gray-300">
        <p className="text-title text-gray-900 font-bold py-1">매장사진</p>
        <div className="w-full flex flex-row gap-2 overflow-auto scrollbar-hidden">
          <Thumbnail
            src="https://placehold.co/100x100/png"
            aspectRatio="1/1"
            className="w-28 h-28"
          />
          <Thumbnail
            src="https://placehold.co/100x100/png"
            aspectRatio="1/1"
            className="w-28 h-28"
          />
          <Thumbnail
            src="https://placehold.co/100x100/png"
            aspectRatio="1/1"
            className="w-28 h-28"
          />
          <Thumbnail
            src="https://placehold.co/100x100/png"
            aspectRatio="1/1"
            className="w-28 h-28"
          />
        </div>
      </div>

      {/* 위치 + 상점 정보 */}
      <div className="flex flex-col px-4 pt-5 pb-8 gap-7">
        <p className="text-title text-gray-900 font-bold py-1">위치</p>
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
    </div>
  );
}

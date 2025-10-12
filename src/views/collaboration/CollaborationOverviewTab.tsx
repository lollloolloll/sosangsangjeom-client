"use client";

import Script from "next/script";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useCallback } from "react";
import { GetAgreementsUniqueData } from "@/entities/collaboration";
import { StoreProfileCard } from "@/entities/store";
import { copyToClipboard, EnhancedHtmlViewer } from "@/shared";
interface Props {
  collaboration: GetAgreementsUniqueData;
}

export default function CollaborationOverviewTab({ collaboration }: Props) {
  const router = useRouter();
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<naver.maps.Map | null>(null);

  const links = [
    collaboration.requestStore.instagramLink,
    collaboration.requestStore.naverPlaceLink,
    collaboration.requestStore.naverBlogLink,
    collaboration.requestStore.homepageLink,
    ...(collaboration.requestStore.etcLinks ?? []),
  ].filter(Boolean) as string[];

  const initializeMap = useCallback(() => {
    if (
      !window.naver ||
      !mapRef.current ||
      !collaboration.requestStore.latitude ||
      !collaboration.requestStore.longitude
    ) {
      return;
    }

    if (mapInstance.current) {
      return;
    }

    const center = new window.naver.maps.LatLng(
      collaboration.requestStore.latitude,
      collaboration.requestStore.longitude
    );

    const map = new window.naver.maps.Map(mapRef.current, {
      center,
      zoom: 16,
      draggable: true,
      zoomControl: false,
      scrollWheel: true,
    });

    mapInstance.current = map;

    const marker = new window.naver.maps.Marker({
      position: center,
      map: map,
    });

    const infoWindow = new window.naver.maps.InfoWindow({
      content: `<div style="padding:10px; font-weight: bold; font-size: 14px; text-align: center;">${collaboration.requestStore.name}</div>`,
    });

    naver.maps.Event.addListener(marker, "mouseover", () =>
      infoWindow.open(map, marker)
    );
    naver.maps.Event.addListener(marker, "mouseout", () => infoWindow.close());
    naver.maps.Event.addListener(marker, "click", () =>
      router.push(`/store/${collaboration.requestStore.id}`)
    );
  }, [collaboration, router]);

  useEffect(() => {
    if (window.naver) {
      initializeMap();
    }

    return () => {
      if (mapInstance.current) {
        mapInstance.current.destroy();
        mapInstance.current = null;
      }
    };
  }, [initializeMap]);

  return (
    <div className="w-full bg-white">
      {/* 주최자 정보 */}
      <div className="flex flex-col px-4 py-5 gap-6 border-b border-gray-300">
        <p className="text-title text-gray-900 font-bold py-1">주최자 정보</p>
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
      {collaboration.agreementsParticipant &&
        collaboration.agreementsParticipant.length > 0 && (
          <div className="flex flex-col px-4 py-5 gap-6 border-b border-gray-300">
            <p className="text-title text-gray-900 font-bold py-1">참여 상점</p>
            <div className="flex gap-2 w-full overflow-auto scrollbar-hidden pr-4">
              {collaboration.agreementsParticipant.map((participant, index) => (
                <StoreProfileCard
                  key={participant.participantStore?.id || index}
                  thumbnailUrl={
                    participant.participantStore?.thumbnail ?? undefined
                  }
                  storeName={participant.participantStore?.name || "참여 상점"}
                  category={
                    participant.participantStore?.infoStoreCategory?.[0]
                      ?.value || ""
                  }
                  onClick={() =>
                    router.push(`/store/${participant.participantStore?.id}`)
                  }
                />
              ))}
            </div>
          </div>
        )}

      {/* 소상팩 내용 */}
      {collaboration.contentHtml && (
        <div className="flex flex-col px-4 pt-5 pb-7 gap-7 border-b border-gray-300">
          <p className="text-title text-gray-900 font-bold py-1">소상팩 내용</p>
          <EnhancedHtmlViewer
            html={collaboration.contentHtml}
            className="text-body text-gray-700 break-keep" // 기존 스타일 클래스 유지
          />
        </div>
      )}

      {/* 소상팩 방식 */}
      {collaboration.agreementsType?.value && (
        <div className="flex flex-col px-4 pt-5 pb-7 gap-7 border-b border-gray-300">
          <p className="text-title text-gray-900 font-bold py-1">소상팩 방식</p>
          <div className="min-w-[12.5rem] flex items-center gap-4 p-4 rounded-lg bg-gray-200">
            <div className="flex flex-col gap-1">
              <p className="text-headline font-bold text-gray-900">
                {collaboration.agreementsType.value}
              </p>
              {collaboration.agreementsType.description && (
                <p className="text-callout text-gray-700">
                  {collaboration.agreementsType.description
                    ?.replace(/\\n/g, "\n")
                    ?.split("\n")
                    ?.map((line, idx) => (
                      <span key={idx}>
                        {line}
                        <br />
                      </span>
                    ))}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 혜택 */}
      {collaboration.infoAgreementsGoal &&
        collaboration.infoAgreementsGoal.length > 0 && (
          <div className="flex flex-col px-4 pt-5 pb-7 gap-7 border-b border-gray-300">
            <p className="text-title text-gray-900 font-bold py-1">혜택</p>
            <div className="flex flex-col gap-2">
              {collaboration.infoAgreementsGoal.map((goal) => (
                <div
                  key={goal.id}
                  className="max-w-fit px-2 py-1 rounded-[0.25rem] bg-gray-200"
                >
                  <p className="text-callout text-gray-700">{goal.value} </p>
                </div>
              ))}
            </div>
          </div>
        )}

      {/* 주최 가게 정보 */}
      {(collaboration.requestStore.address ||
        collaboration.requestStore.businessHours ||
        collaboration.requestStore.phone) && (
        <div className="flex flex-col px-4 pt-5 pb-8 gap-7 border-b border-gray-300">
          <p className="text-title text-gray-900 font-bold py-1">
            주최 가게 정보
          </p>
          {collaboration.requestStore.latitude &&
            collaboration.requestStore.longitude && (
              <div
                ref={mapRef}
                style={{ width: "100%", height: "200px" }}
                className="rounded-md"
              />
            )}
          <div className="flex flex-col justify-center gap-2 text-body text-gray-700">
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
            {links.length > 0 && (
              <div className="flex gap-2 underline">
                {links.map((url, idx) => {
                  const label = url.includes("instagram")
                    ? "인스타그램"
                    : url.includes("naver")
                    ? "네이버"
                    : `링크${idx + 1}`;
                  return (
                    <a
                      key={`${url}-${idx}`}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {label}
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
      <Script
        src={`https://openapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID}`}
        strategy="afterInteractive"
        onLoad={initializeMap}
      />
    </div>
  );
}

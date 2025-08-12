"use client";

import Script from "next/script";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Thumbnail, copyToClipboard } from "@/shared";
import { StoreDetail } from "@/entities/store/types";

type Props = {
  store?: Pick<
    StoreDetail,
    | "id"
    | "name"
    | "address"
    | "phone"
    | "images"
    | "businessHours"
    | "homepageLink"
    | "instagramLink"
    | "naverBlogLink"
    | "naverPlaceLink"
    | "etcLinks"
    | "latitude"
    | "longitude"
  > | null;
};

export default function MyPageOverviewTab({ store }: Props) {
  const router = useRouter();
  const images = store?.images ?? [];
  const links = [
    store?.instagramLink,
    store?.naverPlaceLink,
    store?.naverBlogLink,
    store?.homepageLink,
    ...(store?.etcLinks ?? []),
  ].filter(Boolean) as string[];

  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<naver.maps.Map | null>(null);

  useEffect(() => {
    if (
      !window.naver ||
      !mapRef.current ||
      map ||
      !store?.latitude ||
      !store?.longitude
    )
      return;

    const initializeMap = () => {
      const center = new window.naver.maps.LatLng(
        store.latitude as number,
        store.longitude as number
      );

      const mapInstance = new window.naver.maps.Map(
        mapRef.current as HTMLElement,
        {
          center,
          zoom: 16,
          draggable: true,
          zoomControl: false,
          scrollWheel: true,
        }
      );

      const marker = new window.naver.maps.Marker({
        position: center,
        map: mapInstance,
        title: store.name,
      });

      const infoWindow = new window.naver.maps.InfoWindow({
        content: `<div style="padding:10px; cursor: pointer;" onclick="window.location.href='/store/${store.id}'"><b>${store.name}</b></div>`,
      });

      window.naver.maps.Event.addListener(marker, "click", () => {
        if (infoWindow.getMap()) {
          infoWindow.close();
        } else {
          infoWindow.open(mapInstance, marker);
        }
      });

      window.naver.maps.Event.addListener(marker, "click", () => {
        router.push(`/store/${store.id}`);
      });

      setMap(mapInstance);
    };

    if (window.naver && mapRef.current && !map) {
      initializeMap();
    }
  }, [map, store?.latitude, store?.longitude, store?.name]);

  return (
    <div className="w-full bg-white">
      {/* 매장 사진 */}
      <div className="flex flex-col pl-4 py-5 gap-6 border-b border-gray-300">
        <p className="text-title text-gray-900 font-bold py-1">매장사진</p>
        <div className="w-full flex flex-row gap-2 overflow-auto scrollbar-hidden">
          {images.length === 0 ? (
            <Thumbnail
              src={undefined}
              aspectRatio="1/1"
              className="w-28 h-28"
            />
          ) : (
            images.map((src, i) => (
              <Thumbnail
                key={`${src}-${i}`}
                src={src}
                aspectRatio="1/1"
                className="w-28 h-28"
              />
            ))
          )}
        </div>
      </div>

      {/* 위치 + 상점 정보 */}
      <div className="flex flex-col px-4 pt-5 pb-8 gap-7">
        <p className="text-title text-gray-900 font-bold py-1">위치</p>
        {store?.latitude && store?.longitude && (
          <div
            ref={mapRef}
            style={{ width: "100%", height: "200px" }}
            className="rounded-md overflow-hidden"
          />
        )}
        <div className="flex flex-col gap-2 text-body text-gray-700">
          <p>
            {store?.address ?? "주소 정보 없음"}
            {store?.address && (
              <span
                className="ml-3 text-callout text-gray-500 underline"
                onClick={() => copyToClipboard(store.address!)}
              >
                복사
              </span>
            )}
          </p>
          {store?.businessHours && <p>{store.businessHours}</p>}
          {store?.phone && <p>{store.phone}</p>}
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
      <Script
        src={`https://openapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID}`}
        strategy="afterInteractive"
        onLoad={() => {
          if (mapRef.current && !map && store?.latitude && store?.longitude) {
            const center = new window.naver.maps.LatLng(
              store.latitude as number,
              store.longitude as number
            );

            const mapInstance = new window.naver.maps.Map(
              mapRef.current as HTMLElement,
              {
                center,
                zoom: 16,
                draggable: true,
                zoomControl: false,
                scrollWheel: true,
              }
            );

            const marker = new window.naver.maps.Marker({
              position: center,
              map: mapInstance,
              title: store.name,
            });

            const infoWindow = new window.naver.maps.InfoWindow({
              content: `<div style="padding:10px; cursor: pointer;" onclick="window.location.href='/store/${store.id}'"><b>${store.name}</b></div>`,
            });

            window.naver.maps.Event.addListener(marker, "click", () => {
              if (infoWindow.getMap()) {
                infoWindow.close();
              } else {
                infoWindow.open(mapInstance, marker);
              }
            });

            setMap(mapInstance);
          }
        }}
      />
    </div>
  );
}

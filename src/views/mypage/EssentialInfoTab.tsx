"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";
import { InputField, SelectBox, TextAreaField } from "@/shared";

import {
  InfoStoreType,
  getInfoStoreType,
  useStoreEditStore,
} from "@/entities/store";

type StoreTypeOption = {
  label: string;
  value: string;
};

export default function EssentialInfoTab() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<naver.maps.Map | null>(null);
  const [storeTypes, setStoreTypes] = useState<StoreTypeOption[]>([]);

  const {
    name,
    phone,
    content,
    latitude,
    longitude,
    infoStoreTypeIds,
    setName,
    setPhone,
    setContent,
    setInfoStoreTypeIds,
  } = useStoreEditStore();

  useEffect(() => {
    const fetchStoreTypes = async () => {
      try {
        const response = await getInfoStoreType();
        const options: StoreTypeOption[] = response.data.map(
          (type: InfoStoreType) => ({
            label: type.value,
            value: String(type.id),
          })
        );
        setStoreTypes(options);
      } catch (error) {
        console.error("Failed to fetch store types:", error);
      }
    };
    fetchStoreTypes();
  }, []);

  const initializeMap = useCallback(() => {
    if (!window.naver || !mapRef.current || !latitude || !longitude || !name) {
      return;
    }

    if (mapInstance.current) {
      return;
    }

    const center = new window.naver.maps.LatLng(latitude, longitude);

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
      content: `<div style="padding:10px; font-weight: bold; font-size: 14px; text-align: center;">${name}</div>`,
    });

    naver.maps.Event.addListener(marker, "mouseover", () =>
      infoWindow.open(map, marker)
    );
    naver.maps.Event.addListener(marker, "mouseout", () => infoWindow.close());
  }, [latitude, longitude, name]);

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
    <div className="h-screen overflow-hidden relative px-4">
      <div className="flex flex-col overflow-y-auto scrollbar-hidden h-full gap-5 pt-3">
        <InputField
          label="상점명"
          value={name}
          placeholder="상점명"
          type="text"
          onChange={setName}
        />
        <div className="flex flex-col gap-2">
          <label className="text-body text-gray-500">업종</label>
          <SelectBox
            options={storeTypes.map((type) => type.label)}
            selectedOptions={infoStoreTypeIds
              .map((id) => {
                const found = storeTypes.find(
                  (type: StoreTypeOption) => type.value === String(id)
                );
                return found ? found.label : "";
              })
              .filter(Boolean)}
            placeholder="업종을 선택해주세요."
            onChange={(labels: string[]) => {
              const selectedIds = labels
                .map((label) => {
                  const found = storeTypes.find(
                    (type: StoreTypeOption) => type.label === label
                  );
                  return found ? Number(found.value) : null;
                })
                .filter((id): id is number => id !== null);
              setInfoStoreTypeIds(selectedIds);
            }}
          />
        </div>
        <div>
          <p className="text-body text-gray-500 mb-2">위치</p>
          {latitude && longitude && (
            <div
              ref={mapRef}
              style={{ width: "100%", height: "200px" }}
              className="rounded-md"
            />
          )}
        </div>
        <InputField
          label="전화번호"
          value={phone}
          placeholder="전화번호"
          type="phone"
          onChange={setPhone}
        />
        <TextAreaField
          label="상점 설명"
          value={content}
          maxLength={1000}
          placeholder="1000자 이내의 내용을 입력하세요"
          onChange={setContent}
        />
      </div>

      <Script
        src={`https://openapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID}`}
        strategy="afterInteractive"
        onLoad={initializeMap}
      />
    </div>
  );
}

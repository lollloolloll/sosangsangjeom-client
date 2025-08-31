"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button, InputField, SelectBox, TextAreaField } from "@/shared";

import {
  StoreDetail,
  InfoStoreType,
  getInfoStoreType,
  updateStore,
  UpdateStoreRequest,
} from "@/entities/store";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

type StoreTypeOption = {
  label: string;
  value: string;
};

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
    | "infoStoreType"
    | "name"
    | "phone"
    | "content"
  > | null;
};

export default function EssentialInfoTab({ store }: Props) {
  const router = useRouter();
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<naver.maps.Map | null>(null);
  const [storeTypes, setStoreTypes] = useState<StoreTypeOption[]>([]);
  const [selectedStoreType, setSelectedStoreType] = useState<string[]>([]);
  const [storeName, setStoreName] = useState(store?.name || "");
  const [storePhone, setStorePhone] = useState(store?.phone || "");
  const [storeContent, setStoreContent] = useState(store?.content || "");

  const handleUpdateEssentialInfo = async () => {
    if (!store?.id) {
      toast.error("상점 ID를 찾을 수 없습니다.");
      return;
    }

    const payload: UpdateStoreRequest = {
      name: storeName,
      phone: storePhone,
      content: storeContent,
      infoStoreTypeIds: selectedStoreType.map(Number),
    };

    try {
      await updateStore(store.id, payload);
      toast.success("필수 정보가 성공적으로 수정되었습니다.");
      router.back(); // Or navigate to a success page
    } catch (error) {
      console.error("Failed to update essential info:", error);
      toast.error("필수 정보 수정에 실패했습니다.");
    }
  };

  useEffect(() => {
    setStoreName(store?.name || "");
    setStorePhone(store?.phone || "");
    setStoreContent(store?.content || "");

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
        if (store?.infoStoreType && store.infoStoreType.length > 0) {
          setSelectedStoreType(
            store.infoStoreType.map((type) => String(type.id))
          );
        }
      } catch (error) {
        console.error("Failed to fetch store types:", error);
      }
    };

    fetchStoreTypes();
  }, [store]);

  const initializeMap = useCallback(() => {
    if (
      !window.naver ||
      !mapRef.current ||
      !store?.latitude ||
      !store?.longitude
    ) {
      return;
    }

    if (mapInstance.current) {
      return;
    }

    const center = new window.naver.maps.LatLng(
      store.latitude,
      store.longitude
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
      content: `<div style="padding:10px; font-weight: bold; font-size: 14px; text-align: center;">${store.name}</div>`,
    });

    naver.maps.Event.addListener(marker, "mouseover", () =>
      infoWindow.open(map, marker)
    );
    naver.maps.Event.addListener(marker, "mouseout", () => infoWindow.close());
    // naver.maps.Event.addListener(marker, "click", () =>
    //   router.push(`/store/${store.id}`)
    // );
  }, [store]);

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
      {/* 스크롤 가능한 영역 */}
      <div className="flex flex-col overflow-y-auto scrollbar-hidden h-full gap-5 pt-3">
        <InputField
          label="상점명"
          value={storeName}
          placeholder="상점명"
          type="text"
          onChange={setStoreName}
        />
        <div className="flex flex-col gap-2">
          <label className="text-body text-gray-500">업종</label>
          <SelectBox
            options={storeTypes.map((type) => type.label)}
            selectedOptions={selectedStoreType
              .map((id) => {
                const found = storeTypes.find((type) => type.value === id);
                return found ? found.label : "";
              })
              .filter(Boolean)}
            placeholder="업종을 선택해주세요."
            onChange={(labels: string[]) => {
              const selectedIds = labels
                .map((label) => {
                  const found = storeTypes.find((type) => type.label === label);
                  return found ? found.value : "";
                })
                .filter(Boolean);
              setSelectedStoreType(selectedIds);
            }}
          />
        </div>
        <div>
          <p className="text-body text-gray-500 mb-2">위치</p>
          {store?.latitude && store?.longitude && (
            <div
              ref={mapRef}
              style={{ width: "100%", height: "200px" }}
              className="rounded-md"
            />
          )}
        </div>
        <InputField
          label="전화번호"
          value={storePhone}
          placeholder="전화번호"
          type="phone"
          onChange={setStorePhone}
        />
        <TextAreaField
          label="상점 설명"
          value={storeContent}
          maxLength={60}
          placeholder="60자 이내의 내용을 입력하세요"
          onChange={setStoreContent}
        />
      </div>

      {/* 하단 고정 버튼 */}
      <div
        className="fixed bottom-0 left-0 right-0 z-50 flex justify-center"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="w-full max-w-none md:max-w-[420px] px-4 py-2 bg-gray-100">
          <Button
            variant="primary"
            size="lg"
            isRounded
            className="w-full"
            onClick={handleUpdateEssentialInfo}
          >
            수정 완료
          </Button>
        </div>
      </div>

      <Script
        src={`https://openapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID}`}
        strategy="afterInteractive"
        onLoad={initializeMap}
      />
    </div>
  );
}

"use client";

import Request from "@images/store_request.png";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Header from "@/widgets/header/ui/Header";
import { getStoreUnique, GetStoreUniqueData } from "@/entities/store";
import { Button, FavoriteButton, Thumbnail } from "@/shared";
import Image from "next/image";

export default function StoreRequestPage() {
  const { storeId } = useParams() as { storeId: string };

  const router = useRouter();

  const [store, setStore] = useState<GetStoreUniqueData | null>(null); // 상점 정보

  useEffect(() => {
    const fetch = async () => {
      const res = await getStoreUnique({ id: Number(storeId) });
      setStore(res.data);
    };
    fetch();
  }, [storeId]);

  return (
    <div className="h-screen overflow-auto w-full bg-gray-100 pb-24">
      {/* 헤더 */}
      <div className="fixed top-0 left-0 right-0 z-20">
        <Header
          variant="storeDetail"
          storeName={""}
          className={"px-2"}
          onBackClick={() => {
            router.back();
          }}
          onHeartClick={() => {}}
          onShareClick={() => {}}
        />
      </div>

      {/* 상단 이미지 */}
      <div className="w-full max-w-md mx-auto overflow-x-auto scrollbar-hide">
        <div className="flex gap-2 w-max">
          {store?.images.map((image, idx) => (
            <div key={idx} className="flex-shrink-0 w-full max-w-md">
              <Thumbnail
                src={image}
                alt={`${store.name} 이미지 ${idx + 1}`}
                fullWidth
                aspectRatio="16/9"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 대표 정보 */}
      <div className="flex flex-col gap-1 px-4 py-3 border-b-[0.25rem] border-gray-200">
        <div className="flex flex-row justify-between py-1">
          <p className="text-title font-bold text-gray-900">{store?.name}</p>
          <FavoriteButton
            isSelected={false}
            onToggle={() => {}}
            showCount
            count={12}
          />
        </div>
        <p className="text-callout text-gray-700">
          {store?.address} ·{/*{store?.infoStoreCategory[0].value}*/}
        </p>
      </div>

      {/* 안내 문구 */}
      <div className="flex items-center justify-center gap-5">
        <Image
          src={Request}
          alt={"맞잡은 두 손"}
          fill
          className="object-cover"
        />
        <p className="text-body font-bold text-Chateau-Green-400">
          <span>소상팩을 위해</span>
          <span>등록 요청을 해보세요</span>
        </p>
      </div>

      {/* 하단 고정 버튼 */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 px-4 w-full bg-gray-100">
        <Button variant="primary" size="lg" onClick={() => {}}>
          요청하기
        </Button>
      </div>
    </div>
  );
}

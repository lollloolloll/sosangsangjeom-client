import { useRouter } from "next/navigation";
import { StoreRecommendedCard } from "@/entities/store";

interface StoreCompact {
  id: number;
  name: string;
  thumbnail?: string;
  address: string;
}

interface RecentViewedStoresProps {
  stores: StoreCompact[];
  onClearAll: React.MouseEventHandler<HTMLButtonElement>;
}

export default function RecentViewedStores({
  stores,
  onClearAll,
}: RecentViewedStoresProps) {
  const router = useRouter();

  const handleStoreClick = (storeId: number) => {
    router.push(`/store/${storeId}`);
  };

  return (
    <div className="w-full flex flex-col py-2 gap-3 px-4 bg-gray-100">
      <div className="flex justify-between items-center py-3">
        <p className="text-title font-bold text-gray-900">최근 본 상점</p>
        <button onClick={onClearAll} className="text-subheadline text-gray-700">
          전체 삭제
        </button>
      </div>

      <div className="flex gap-2 overflow-y-scroll scrollbar-hidden">
        {stores.map((store) => (
          <StoreRecommendedCard
            key={store.id}
            thumbnail={store.thumbnail || null}
            name={store.name}
            category={""} // 임시로 빌드 에러를 잡기 위해 수정
            address={store.address}
            onClick={() => handleStoreClick(store.id)}
          />
        ))}
      </div>
    </div>
  );
}

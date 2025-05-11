import { useRouter } from "next/navigation";
import { GetStoreData, StoreCard } from "@/entities/store";

interface RecentViewedStoresProps {
  stores: GetStoreData[];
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
        <p className="text-title font-bold text-gray-900">최근 본 가게</p>
        <button onClick={onClearAll} className="text-subheadline text-gray-700">
          전체 삭제
        </button>
      </div>

      <div className="flex gap-2 overflow-y-scroll scrollbar-hidden">
        {stores.map((store) => (
          <StoreCard
            key={store.id}
            thumbnail={store.thumbnail}
            name={store.name}
            category={store.infoStoreCategory[0].value}
            address={store.address}
            onClick={() => handleStoreClick(store.storeId)}
          />
        ))}
      </div>
    </div>
  );
}

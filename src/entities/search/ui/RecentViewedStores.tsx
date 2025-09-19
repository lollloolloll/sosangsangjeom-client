import { useRouter } from "next/navigation";
import { StoreRecommendedCard } from "@/entities/store";

// ReturnType 유틸리티 타입을 사용하기 위해 추가
type AppRouterInstance = ReturnType<typeof useRouter>;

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
  // 1. 타입을 직접 추론하여 사용합니다. `any`도 없고, import 에러도 없습니다.
  let router: AppRouterInstance | null = null;

  try {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    router = useRouter();
  } catch {
    // 2. (error)를 완전히 제거하여 `no-unused-vars` 에러를 해결합니다.
    // Storybook 환경에서는 router가 없을 수 있음
    console.log("Router not available in Storybook environment");
  }

  const handleStoreClick = (storeId: number) => {
    if (router) {
      router.push(`/store/${storeId}`);
    } else {
      // Storybook 환경에서는 콘솔에 로그 출력
      console.log(`Would navigate to: /store/${storeId}`);
    }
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

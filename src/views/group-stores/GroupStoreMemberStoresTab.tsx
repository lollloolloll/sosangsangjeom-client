import { useEffect, useState } from "react";
import { GetGroupStoreUniqueData } from "@/entities/group-stores";
import { StoreCard } from "@/shared";
import { getStores, GetStoreData } from "@/entities/store";

interface GroupStoreMemberStoresTabProps {
  groupStore: GetGroupStoreUniqueData;
}

export function GroupStoreMemberStoresTab({ groupStore }: GroupStoreMemberStoresTabProps) {
  const [memberStores, setMemberStores] = useState<GetStoreData[]>([]);

  useEffect(() => {
    const fetchMemberStores = async () => {
      if (groupStore?.id) {
        try {
          const res = await getStores({
            page: 1,
            take: 100, // Adjust take as needed
            groupStoreId: groupStore.id,
          });
          setMemberStores(res.data);
        } catch (error) {
          console.error("Failed to fetch member stores:", error);
        }
      }
    };

    fetchMemberStores();
  }, [groupStore?.id]);

  if (!groupStore) return null;

  return (
    <div className="flex flex-col gap-4 p-4 bg-white mt-2">
      <p className="text-subTitle font-bold text-gray-900">소속 상점 목록</p>
      {memberStores && memberStores.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {memberStores.map((store) => (
            <StoreCard key={store.id} store={store} />
          ))}
        </div>
      ) : (
        <p className="text-body text-gray-600">소속된 상점이 없습니다.</p>
      )}
    </div>
  );
}

import ChipList from "@/widgets/chipList/ui/ChipList";
import { useEffect, useState } from "react";
import { GetGroupStoreUniqueData } from "@/entities/group-stores";
import { getStores, GetStoreData } from "@/entities/store";
import GroupStoreListItem from "@/entities/group-stores/ui/GroupStoreListItem";

interface GroupStoreMemberStoresTabProps {
  groupStore: GetGroupStoreUniqueData;
}

export function GroupStoreMemberStoresTab({
  groupStore,
}: GroupStoreMemberStoresTabProps) {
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
      <ChipList
        chipList={["전체", "카페", "음식점", "서비스"]}
        onChipClick={() => {}}
        selected="전체"
      />
      <p className="text-subTitle font-bold text-gray-900">소속 상점 목록</p>
      {memberStores && memberStores.length > 0 ? (
        <div className="flex flex-col">
          {memberStores.map((store) => (
            <GroupStoreListItem key={store.id} store={store} />
          ))}
        </div>
      ) : (
        <p className="text-body text-gray-600">소속된 상점이 없습니다.</p>
      )}
    </div>
  );
}

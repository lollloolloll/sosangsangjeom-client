import { GetGroupStoreUniqueData } from "@/entities/group-stores";

interface GroupStoreOverviewTabProps {
  groupStore: GetGroupStoreUniqueData;
}

export function GroupStoreOverviewTab({
  groupStore,
}: GroupStoreOverviewTabProps) {
  if (!groupStore) return null;

  return (
    <div className="flex flex-col gap-4 p-4 bg-white mt-2">
      <div className="flex flex-col gap-2">
        <p className="text-subTitle font-bold text-gray-900">상점가 정보</p>
        <div className="flex flex-col gap-1 text-body text-gray-700">
          <p>📍 {groupStore.address}</p>
          <p>📞 {groupStore.phone || "정보 없음"}</p>
          <p>🌐 {groupStore.homepageLink || "정보 없음"}</p>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-subTitle font-bold text-gray-900">소개</p>
        <p className="text-body text-gray-700">
          {groupStore.description || "소개 정보 없음"}
        </p>
      </div>
    </div>
  );
}

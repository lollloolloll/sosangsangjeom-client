import ChipList from "@/widgets/chipList/ui/ChipList";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { GetGroupStoreUniqueData } from "@/entities/group-stores";
import {
  getAgreementRequests,
  GetAgreementsData,
} from "@/entities/collaboration";
import GroupCollaborationListItem from "@/entities/group-stores/ui/GroupCollaborationListItem";

interface GroupStoreCollaborationTabProps {
  groupStore: GetGroupStoreUniqueData;
}

export function GroupStoreCollaborationTab({
  groupStore,
}: GroupStoreCollaborationTabProps) {
  const router = useRouter();
  const [agreements, setAgreements] = useState<GetAgreementsData[]>([]);

  useEffect(() => {
    const fetchAgreements = async () => {
      if (groupStore?.id) {
        try {
          const res = await getAgreementRequests({
            page: 1,
            take: 100, // Adjust take as needed
            groupStoreId: groupStore.id,
          });
          setAgreements(res.data);
        } catch (error) {
          console.error("Failed to fetch agreements:", error);
        }
      }
    };

    fetchAgreements();
  }, [groupStore?.id]);

  if (!groupStore) return null;

  return (
    <div className="flex flex-col gap-4 p-4 bg-white mt-2">
      <ChipList
        chipList={["전체", "진행중", "완료", "모집중"]}
        onChipClick={() => {}}
        selected="전체"
      />
      <p className="text-subTitle font-bold text-gray-900">협업 목록</p>
      {agreements && agreements.length > 0 ? (
        <div className="flex flex-col">
          {agreements.map((agreement) => (
            <GroupCollaborationListItem
              key={agreement.id}
              thumbnailUrl={agreement.images[0]}
              title={agreement.title}
              category={agreement.agreementsCategory?.value || null}
              progressState={agreement.progressState}
              participantThumbnailUrls={agreement.agreementsParticipant
                .map((p) => p.participantStore.thumbnail)
                .filter((thumbnail): thumbnail is string => !!thumbnail)}
              participantCount={agreement.participantCount}
              onClick={() => router.push(`/collaborations/${agreement.id}`)}
            />
          ))}
        </div>
      ) : (
        <p className="text-body text-gray-600">진행 중인 협업이 없습니다.</p>
      )}
    </div>
  );
}

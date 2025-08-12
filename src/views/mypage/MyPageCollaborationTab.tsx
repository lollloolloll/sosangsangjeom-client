"use client";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  AGREEMENTS_PROGRESS_STATE,
  CollaborationListItem,
  getAgreementRequests,
  GetAgreementsData,
} from "@/entities/collaboration";
import ChipList from "@/widgets/chipList/ui/ChipList";

type AgreementWithCount = GetAgreementsData & {
  _count?: {
    agreementsLike: number;
  };
};

type Props = {
  storeId: number;
};

export default function MyPageCollaborationTab({ storeId }: Props) {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [agreements, setAgreements] = useState<AgreementWithCount[]>([]);
  const [filter, setFilter] = useState<
    | typeof AGREEMENTS_PROGRESS_STATE.RECRUITING
    | typeof AGREEMENTS_PROGRESS_STATE.STARTING
    | typeof AGREEMENTS_PROGRESS_STATE.COMPLETED
    | undefined
  >(undefined);

  useEffect(() => {
    const fetch = async () => {
      try {
        setLoading(true);
        const res = await getAgreementRequests({ page: 1, take: 50 });
        const list = res.data.filter(
          (a) => a.requestStore && a.requestStore.id === storeId
        );
        setAgreements(list);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [storeId]);

  const filtered = useMemo(() => {
    if (!filter) return agreements;
    return agreements.filter((a) => a.progressState === filter);
  }, [agreements, filter]);

  const stats = useMemo(() => {
    const total = agreements.length;
    const likes = agreements.reduce(
      (sum, a) =>
        sum +
        (a._count?.agreementsLike ??
          (Array.isArray(a.agreementsLike) ? a.agreementsLike.length : 0)),
      0
    );
    const reviews = agreements.reduce(
      (sum, a) => sum + (a.agreementsReview?.length ?? 0),
      0
    );
    return { total, likes, reviews };
  }, [agreements]);

  return (
    <div className="w-full bg-white">
      {/* 협업 정보 */}
      <div className="flex flex-col px-4 pt-5 pb-8">
        <p className="text-title text-gray-900 font-bold py-1">협업 정보</p>

        {/* 전체 협업 수 */}
        <div className="w-full flex flex-row py-3 mb-3">
          <div className="w-full flex flex-col p-4 text-center">
            <p className="text-body text-gray-700">협업</p>
            <p className="text-headline text-gray-900">{stats.total}</p>
          </div>
          <div className="w-full flex flex-col p-4 text-center">
            <p className="text-body text-gray-700">리뷰</p>
            <p className="text-headline text-gray-900">{stats.reviews}</p>
          </div>
          <div className="w-full flex flex-col p-4 text-center">
            <p className="text-body text-gray-700">좋아요</p>
            <p className="text-headline text-gray-900">{stats.likes}</p>
          </div>
        </div>

        <ChipList
          chipList={["모집중", "진행중", "완료"]}
          onChipClick={(selected) => {
            if (selected === "모집중")
              setFilter(AGREEMENTS_PROGRESS_STATE.RECRUITING);
            else if (selected === "진행중")
              setFilter(AGREEMENTS_PROGRESS_STATE.STARTING);
            else if (selected === "완료")
              setFilter(AGREEMENTS_PROGRESS_STATE.COMPLETED);
            else setFilter(undefined);
          }}
        />

        <div className="flex flex-col mt-3">
          {loading && <p className="px-4 py-6 text-gray-500">불러오는 중...</p>}
          {!loading && filtered.length === 0 && (
            <p className="px-4 py-6 text-gray-500">표시할 협업이 없습니다.</p>
          )}
          {filtered.map(
            (a) =>
              a.requestStore && (
                <CollaborationListItem
                  key={a.id}
                  thumbnailUrl={a.requestStore.thumbnail ?? undefined}
                  title={a.title}
                  category={a.agreementsCategory?.value ?? null}
                  progressState={a.progressState}
                  participantThumbnailUrls={
                    (a.agreementsParticipant ?? [])
                      .map((p) => p.store?.thumbnail)
                      .filter(Boolean) as string[]
                  }
                  participantCount={a.participantCount}
                  onClick={() => {
                    router.push(`/collaborations/${a.id}`);
                  }}
                />
              )
          )}
        </div>
      </div>
    </div>
  );
}

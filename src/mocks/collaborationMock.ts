import {
  GetCollaborationRequest,
  GetCollaborationResponse,
  GetCollaborationUniqueResponse,
} from "@/entities/collaboration";
import { AGREEMENTS_PROGRESS_STATE } from "@/entities/collaboration/types";

const allData = Array.from({ length: 100 }, (_, i) => {
  const participantCount = Math.floor(Math.random() * 10);

  const AGREEMENTS_PROGRESS_STATE_VALUES = Object.values(
    AGREEMENTS_PROGRESS_STATE
  );

  return {
    id: i + 1,
    title: `협업 프로젝트 ${i + 1}`,
    content: `소상공인 협업 설명 ${i + 1}`,
    contentHtml: `<p>소상공인 협업 설명 ${i + 1}</p>`,
    startDate: `2025-05-${(i % 28) + 1}T09:00:00.000Z`,
    endDate: `2025-06-${(i % 28) + 1}T18:00:00.000Z`,
    serviceType: ["함께제작", "함께할인", "공간공유", "공동구매"][i % 4],
    agreementsType: ["PERSONAL", "GROUP"][i % 2],
    state:
      AGREEMENTS_PROGRESS_STATE_VALUES[
        Math.floor(Math.random() * AGREEMENTS_PROGRESS_STATE_VALUES.length)
      ],
    goals: ["브랜드 인지도", "SNS 마케팅"],
    thumbnail: "https://placehold.co/600x400/png",
    images: Array.from(
      { length: Math.max(1, Math.floor(Math.random() * 4)) },
      () => `https://placehold.co/600x400/png`
    ),
    participantCount: participantCount,
    requestStoreId: i + 100,
    createdAt: new Date(Date.now() - i * 1000 * 60 * 60).toISOString(),
    updatedAt: new Date().toISOString(),
    deletedAt: null,

    // CollaborationCard 추가
    region: [
      "서울 강남구",
      "부산 해운대구",
      "경기 성남시",
      "인천 연수구",
      "대구 중구",
    ][i % 5],
    liked: Math.random() > 0.7,
    storename: `참여 스토어 ${i + 1}`,
    participantThumbnailUrls: Array.from(
      {
        length: Math.floor(Math.random() * (Math.min(participantCount, 3) + 1)),
      },
      () =>
        `https://i.pravatar.cc/40?u=${Math.random().toString(36).substring(7)}`
    ),
  };
});

export const mockGetCollaboration = ({
  page,
  take,
  keyword,
  sort,
}: GetCollaborationRequest): GetCollaborationResponse => {
  let filtered = allData;

  // keyword 필터링
  if (keyword) {
    filtered = filtered.filter((item) =>
      item.title.toLowerCase().includes(keyword.toLowerCase())
    );
  }

  // 정렬
  switch (sort) {
    case "CREATED_AT:DESC":
      filtered = filtered.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      break;
  }

  const start = (page - 1) * take;
  const end = start + take;
  const paginated = filtered.slice(start, end);

  return {
    data: paginated,
    meta: {
      currentPage: page,
      currentTake: take,
      totalPage: Math.ceil(filtered.length / take),
      totalCount: filtered.length,
    },
    resultCode: 999999,
    message: "성공적으로 조회되었습니다.",
  };
};

export const mockGetCollaborationUniqueResponse = (
  collaborationId: number
): GetCollaborationUniqueResponse => {
  const collaboration = allData.find((s) => s.id === collaborationId);

  if (!collaboration) {
    throw new Error("Collaboration not found");
  }

  return {
    data: [
      {
        ...collaboration,
      },
    ],
    resultCode: 999999,
    message: "협업 상세 조회 성공",
  };
};

export const mockCollaborationMethods = [
  {
    method: "공동 할인",
    description: "여러 매장이 함께 할인 행사를 열어 고객을 유치해요.",
    tag: "방문자 수 230% 증가",
  },
  {
    method: "공동 제작",
    description: "매장 간 협업으로 새로운 상품과 콘텐츠를 만들어요.",
    tag: "매출 150% 증가",
  },
  {
    method: "공동 체험",
    description: "고객이 직접 참여할 수 있는 체험형 이벤트를 운영해요.",
    tag: "구매 전환율 21% 증가",
  },
  {
    method: "공동 홍보",
    description: "매장이 함께 온라인에서 홍보 활동을 진행해요.",
    tag: "SNS 언급량 400% 증가",
  },
];

export const mockCollaborationGoals = [
  "지역 내 브랜드 인지도를 높여요",
  "매출 증가를 기대할 수 있어요",
  "새로운 고객층을 확보해요",
];

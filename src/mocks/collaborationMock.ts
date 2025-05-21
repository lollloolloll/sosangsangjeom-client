import {
  GetCollaborationRequest,
  GetCollaborationResponse,
} from "@/entities/collaboration";

const allData = Array.from({ length: 100 }, (_, i) => {
  const participantCount = Math.floor(Math.random() * 100);
  const sampleTags = [
    ["모집중", "공동할인", "신규"],
    ["모집중"],
    ["공동할인", "신규"],
    [],
  ];
  return {
    id: i + 1,
    title: `협업 프로젝트 ${i + 1}`, //CollaborationCard: title
    content: `소상공인 협업 설명 ${i + 1}`, //CollaborationCard:description
    serviceType: ["플라워샵", "카페", "피시방방"][i % 3], //CollaborationCard:category
    
    thumbnail: "https://placehold.co/600x400/png", //단일 썸네일일
    images: Array.from( //CollaborationCard: storeThumbnailUrls
      { length: Math.max(1, Math.floor(Math.random() * 4)) },
      () => `https://placehold.co/600x400/png`
    ),
    participantCount: participantCount, //CollaborationCard: participant
    state: ["PENDING", "WATCHING", "STARTING", "END", "ACTIVE", "DISABLED"][i % 6],
    contentHtml: `<p>소상공인 협업 설명 ${i + 1}</p>`,
    startDate: `2025-05-${(i % 28) + 1}T09:00:00.000Z`,
    endDate: `2025-06-${(i % 28) + 1}T18:00:00.000Z`,
    agreementsType: ["PERSONAL", "GROUP"][i % 2],
    goals: ["브랜드 인지도", "SNS 마케팅"],
    requestStoreId: i + 100,
    createdAt: new Date(Date.now() - i * 1000 * 60 * 60).toISOString(),
    updatedAt: new Date().toISOString(),
    deletedAt: null,
    // ---CollaborationCard 에 의해 추가된 필드--
    tag: sampleTags[i % sampleTags.length], //CollaborationCard: tag
    region: ["서울 강남구", "부산 해운대구", "경기 성남시", "인천 연수구", "대구 중구"][i % 5], // ProjectCard: region (필수)
    liked: Math.random() > 0.7, //CollaborationCard: liked 
    storename: `참여 스토어 ${i+1}`, //CollaborationCard: storename (선택)
    participantThumbnailUrls: Array.from(//CollaborationCard: participantThumbnailUrls(선택)
      { length: Math.floor(Math.random() * (Math.min(participantCount, 3) + 1)) },
      () => `https://i.pravatar.cc/40?u=${Math.random().toString(36).substring(7)}`
    )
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

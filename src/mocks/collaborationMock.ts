import {
  GetCollaborationRequest,
  GetCollaborationResponse,
} from "@/entities/collaboration";

const allData = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  title: `협업 프로젝트 ${i + 1}`,
  content: `소상공인 협업 설명 ${i + 1}`,
  contentHtml: `<p>소상공인 협업 설명 ${i + 1}</p>`,
  startDate: `2025-05-${(i % 28) + 1}T09:00:00.000Z`,
  endDate: `2025-06-${(i % 28) + 1}T18:00:00.000Z`,
  serviceType: ["AI", "EVENT", "PROMOTION"][i % 3],
  agreementsType: ["PERSONAL", "GROUP"][i % 2],
  state: ["PENDING", "WATCHING", "STARTING", "END", "ACTIVE", "DISABLED"][
    i % 6
  ],
  goals: ["브랜드 인지도", "SNS 마케팅"],
  thumbnail: "https://placehold.co/600x400/png",
  images: ["https://placehold.co/600x400/png"],
  participantCount: Math.floor(Math.random() * 100),
  requestStoreId: i + 100,
  createdAt: new Date(Date.now() - i * 1000 * 60 * 60).toISOString(),
  updatedAt: new Date().toISOString(),
  deletedAt: null,
}));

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

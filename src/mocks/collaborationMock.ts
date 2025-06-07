import {
  GetAgreementsUniqueParams,
  PostAgreementsRequest,
  PostAgreementsResponse,
} from "./../entities/collaboration/types";
import {
  GetAgreementsParams,
  GetAgreementsResponse,
  GetAgreementsUniqueResponse,
} from "@/entities/collaboration";
import {
  Agreements,
  AGREEMENTS_PARTICIPANT_TYPE,
  AGREEMENTS_PROGRESS_STATE,
  AGREEMENTS_STATE,
  InfoAgreementsCategory,
  InfoAgreementsGoal,
  InfoAgreementsParticipantInput,
  InfoAgreementsType,
} from "@/entities/collaboration/types";
import { STORE_BUSINESS_TYPE, STORE_STATE } from "@/entities/store";

const participantTypes = Object.values(
  AGREEMENTS_PARTICIPANT_TYPE
) as AGREEMENTS_PARTICIPANT_TYPE[];
const progressStates = Object.values(
  AGREEMENTS_PROGRESS_STATE
) as AGREEMENTS_PROGRESS_STATE[];
const agreementStates = Object.values(AGREEMENTS_STATE) as AGREEMENTS_STATE[];

// 협업 타입 mock
export const infoAgreementsTypesMock: InfoAgreementsType[] = [
  {
    id: 1,
    value: "공동 프로모션",
    description: "여러 상점이 함께하는 이벤트",
    createdAt: new Date().toISOString(),
    categories: [],
    agreements: [],
  },
];

// 협업 카테고리 mock
export const infoAgreementsCategoriesMock: InfoAgreementsCategory[] = [
  {
    id: 1,
    value: "SNS 이벤트",
    agreementsTypeId: 1,
    agreementsType: infoAgreementsTypesMock[0],
    createdAt: new Date().toISOString(),
    agreements: [],
  },
];

// 협업 목적 mock
export const infoAgreementsGoalsMock: InfoAgreementsGoal[] = [
  {
    id: 1,
    value: "브랜드 인지도 향상",
    agreements: [],
    createdAt: new Date().toISOString(),
  },
];

// 신청자 입력 mock
export const infoAgreementsParticipantInputsMock: InfoAgreementsParticipantInput[] =
  [
    {
      id: 1,
      value: "참여 이유를 적어주세요",
      agreements: [],
      createdAt: new Date().toISOString(),
    },
  ];

// 협업 요청 mock
export const agreementsMock: Agreements[] = Array.from(
  { length: 100 },
  (_, i) => {
    const now = new Date();
    const createdAt = new Date(
      now.getTime() - 1000 * 60 * 60 * 24 * i
    ).toISOString();

    return {
      id: i + 1,
      title: `협업 요청 ${i + 1}`,
      contentHtml: `이 협업은 ${i + 1}번째 협업입니다.`,
      startDate: new Date(
        now.getTime() + 1000 * 60 * 60 * 24 * 2
      ).toISOString(),
      endDate: new Date(now.getTime() + 1000 * 60 * 60 * 24 * 30).toISOString(),
      agreementsParticipantType: participantTypes[i % participantTypes.length],
      participantCount: 5 + i,
      images: ["https://placehold.co/300x200/png"],
      progressState: progressStates[i % progressStates.length],
      state: agreementStates[i % agreementStates.length],
      isAgreedService: true,
      infoAgreementsTypeId: 1,
      infoAgreementsCategoryId: 1,
      requestUserId: i + 1,

      infoAgreementsCategory: infoAgreementsCategoriesMock[0],
      infoAgreementsType: infoAgreementsTypesMock[0],
      user: null,
      chatRoom: null,

      infoAgreementsGoal: [...infoAgreementsGoalsMock],
      infoAgreementsParticipantInput: [...infoAgreementsParticipantInputsMock],
      agreementsParticipant: [],
      agreementsLike: [],
      agreementsReview: [],

      createdAt,
      updatedAt: createdAt,
      deletedAt: null,
    };
  }
);

/* ============================================================================
 * MOCK API HANDLER
 * ============================================================================
 */

/**
 * [POST] /agreements-requests
 * 협약 요청 생성
 */
export const mockPostAgreements = (
  request: PostAgreementsRequest
): PostAgreementsResponse => {
  console.log("협업 요청 생성 완료", request);

  return {
    data: { id: 200 },
    resultCode: 999999,
    message: "결과 메세지가 반환됩니다.",
  };
};

/**
 * [GET] /agreements-requests
 * 협약 요청 목록 조회
 */
export const mockGetAgreements = ({
  keyword,
  sort,
  page,
  take,
}: GetAgreementsParams): GetAgreementsResponse => {
  let filtered = agreementsMock;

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
  const paginated = filtered.slice(start, end).map((item) => ({
    id: item.id,
    title: item.title,
    content: item.contentHtml,
    contentHtml: item.contentHtml,
    startDate: item.startDate,
    endDate: item.endDate,
    serviceType: null,
    agreementsType: item.agreementsParticipantType,
    state: item.progressState,
    goals: [],
    thumbnail: "https://placehold.co/300x200/png",
    images: item.images,
    participantCount: item.participantCount,
    requestStoreId: item.requestUserId, // 상점 아이디로 수정해야함
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
    deletedAt: item.deletedAt ?? null,
    /* ============================================================================
     * 새로 추가된 데이터(swagger랑 불일치)
     * ============================================================================
     */
    infoAgreementsCategory: item.infoAgreementsCategory,
    storename: item.title + "의 상점",
    region: "서울",
    participantThumbnailUrls: Array.from(
      { length: Math.min(item.participantCount, 3) },
      (_, i) => `https://placehold.co/300x200/png?text=P${i + 1}`
    ),
    tag: ["새로 추가될 속성"],
  }));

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

/**
 * [GET] /agreements-requests/{id}
 * 협약 요청 단일 조회
 */
export const mockGetAgreementsUnique = ({
  id,
}: GetAgreementsUniqueParams): GetAgreementsUniqueResponse => {
  const agreement = agreementsMock.find((a) => a.id === id);

  if (!agreement) {
    throw new Error("Collaboration not found");
  }

  return {
    data: {
      id: agreement.id,
      title: agreement.title,
      content: agreement.contentHtml,
      contentHtml: agreement.contentHtml,
      startDate: agreement.startDate,
      endDate: agreement.endDate,
      serviceType: null,
      agreementsType: agreement.agreementsParticipantType,
      state: agreement.progressState,
      goals: [],
      thumbnail: "https://placehold.co/300x200/png",
      images: agreement.images,
      participantCount: agreement.participantCount,
      requestStoreId: 100,
      createdAt: agreement.createdAt,
      updatedAt: agreement.updatedAt,
      deletedAt: agreement.deletedAt ?? null,
      store: {
        id: 100,
        storeId: 100,
        crawlerUrl: "https://example.com/store/100",
        name: "행복상점",
        businessType: STORE_BUSINESS_TYPE.SMALL_BUSINESS,
        address: "서울특별시 강남구 테헤란로 123",
        phone: "010-1234-5678",
        thumbnail: "https://placehold.co/100x100/png",
        snsLinks: ["https://instagram.com/happy_store"],
        images: [
          "https://placehold.co/300x200/png",
          "https://placehold.co/300x200/png?text=Interior",
        ],
        content: "따뜻한 커뮤니티와 함께하는 행복상점입니다.",
        reviewImages: [
          "https://placehold.co/100x100/png?text=Review1",
          "https://placehold.co/100x100/png?text=Review2",
        ],
        merchantNumber: "123-45-67890",
        latitude: 37.5665,
        longitude: 126.978,
        state: STORE_STATE.ENABLED,
        temperature: "36.5",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        deletedAt: null,
      },
      storeOnReview: [
        {
          id: 1,
          count: 3,
          createdAt: new Date().toISOString(),
          storeReviewId: 10,
          storeId: 100,
          infoStoreReviewKeywordId: 101,
          agreementsRequestId: agreement.id,
        },
      ],
      agreementsRequestParticipant: [
        {
          id: 1,
          content: "좋은 협업 기대합니다.",
          state: STORE_STATE.ENABLED,
          agreementsRequestId: agreement.id,
          participantStoreId: 201,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          deletedAt: new Date().toISOString(),
        },
      ],
    },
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

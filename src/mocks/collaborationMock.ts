import {
  GetAgreementsData,
  GetAgreementsUniqueData,
  GetAgreementsUniqueParams,
  PostAgreementsData,
  PostAgreementsRequest,
} from "./../entities/collaboration/types";
import { GetAgreementsParams } from "@/entities/collaboration";
import {
  Agreement,
  AGREEMENTS_PARTICIPANT_TYPE,
  AGREEMENTS_PROGRESS_STATE,
  AGREEMENTS_STATE,
  AgreementCategory,
  InfoAgreementsGoal,
  AgreementType,
} from "@/entities/collaboration/types";
import { STORE_BUSINESS_TYPE, STORE_STATE } from "@/entities/store";
import { ApiResponse, PaginatedApiResponse } from "@/shared";

// 신청자 입력 mock (로컬 정의)
export interface AgreementsParticipantInput {
  id: number;
  value: string;
  agreements: Agreement[]; // Adjust type if Agreements is defined elsewhere
  createdAt: string;
}

const participantTypes = Object.values(
  AGREEMENTS_PARTICIPANT_TYPE
) as AGREEMENTS_PARTICIPANT_TYPE[];
const progressStates = Object.values(
  AGREEMENTS_PROGRESS_STATE
) as AGREEMENTS_PROGRESS_STATE[];
const agreementStates = Object.values(AGREEMENTS_STATE) as AGREEMENTS_STATE[];

// 협업 타입 mock
export const infoAgreementsTypesMock: AgreementType[] = [
  {
    id: 1,
    value: "공동 프로모션",
    description: "여러 상점이 함께하는 이벤트",
    createdAt: new Date().toISOString(),
    iconUrl: null,
    isMain: false,
    mainTitle: null,
    mainTitleHighlightWord: null,
  },
];

// 협업 카테고리 mock
export const infoAgreementsCategoriesMock: AgreementCategory[] = [
  {
    id: 1,
    value: "SNS 이벤트",
    agreementsTypeId: 1,
    createdAt: new Date().toISOString(),
  },
];

// 협업 목적 mock
export const infoAgreementsGoalsMock: InfoAgreementsGoal[] = [
  {
    id: 1,
    value: "브랜드 인지도 향상",
    highlightWord: "브랜드 인지도",
    createdAt: new Date().toISOString(),
  },
];

// 신청자 입력 mock
export const infoAgreementsParticipantInputsMock: AgreementsParticipantInput[] =
  [
    {
      id: 1,
      value: "참여 이유를 적어주세요",
      agreements: [],
      createdAt: new Date().toISOString(),
    },
  ];

// 협업 요청 mock
export const agreementsMock: Agreement[] = Array.from(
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
      agreementsTypeId: 1,
      agreementsCategoryId: 1,
      requestStoreId: i + 1,

      agreementsCategory: infoAgreementsCategoriesMock[0],
      agreementsType: infoAgreementsTypesMock[0],
      requestStore: {
        id: i + 1,
        storeId: i + 1,
        crawlerUrl: `https://example.com/store/${i + 1}`,
        name: `상점 ${i + 1}`,
        businessType: STORE_BUSINESS_TYPE.SMALL_BUSINESS,
        address: "서울특별시 강남구 테헤란로 123",
        phone: "010-1234-5678",
        thumbnail: "https://placehold.co/100x100/png",
        snsLinks: ["https://instagram.com/happy_store"],
        images: ["https://placehold.co/300x200/png"],
        content: "따뜻한 커뮤니티와 함께하는 행복상점입니다.",
        reviewImages: ["https://placehold.co/100x100/png"],
        merchantNumber: "123-45-67890",
        latitude: 37.5665,
        longitude: 126.978,
        state: STORE_STATE.ENABLED,
        temperature: "36.5",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        deletedAt: null,
        businessHours: null,
        homepageLink: null,
        instagramLink: null,
        naverBlogLink: null,
        naverPlaceLink: null,
        etcLinks: [],
        infoStoreCategory: [],
        infoStoreType: [],
        isBaged: false,
        user: [],
        agreements: [],
        agreementsParticipant: [],
        storeReview: [],
        storeLike: [],
        storeBookmark: [],
        agreementsReviewWrite: [],
        agreementsReviewTarget: [],
      },

      infoAgreementsGoal: [...infoAgreementsGoalsMock],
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
): ApiResponse<PostAgreementsData> => {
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
  search: keyword,
  sort,
  page,
  take,
}: GetAgreementsParams): PaginatedApiResponse<GetAgreementsData[]> => {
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
  const paginated: GetAgreementsData[] = filtered
    .slice(start, end)
    .map((item) => ({
      id: item.id,
      title: item.title,
      contentHtml: item.contentHtml,
      startDate: item.startDate,
      endDate: item.endDate,
      agreementsParticipantType: item.agreementsParticipantType,
      participantCount: item.participantCount,
      images: item.images,
      progressState: item.progressState,
      state: item.state,
      isAgreedService: item.isAgreedService,
      agreementsTypeId: item.agreementsTypeId,
      agreementsCategoryId: item.agreementsCategoryId,
      requestStoreId: item.requestStoreId,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
      deletedAt: item.deletedAt ?? null,
      agreementsParticipant: item.agreementsParticipant,
      agreementsCategory: {
        id: item.agreementsCategory.id,
        value: item.agreementsCategory.value,
      },
      agreementsType: {
        id: item.agreementsType.id,
        value: item.agreementsType.value,
      },
      requestStore: {
        id: item.requestStore.id,
        name: item.requestStore.name,
        thumbnail: item.requestStore.thumbnail,
        infoStoreCategory: item.requestStore.infoStoreCategory,
        infoStoreType: item.requestStore.infoStoreType,
        address: item.requestStore.address,
      },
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
}: GetAgreementsUniqueParams): ApiResponse<GetAgreementsUniqueData> => {
  const agreement = agreementsMock.find((a) => a.id === id);

  if (!agreement) {
    throw new Error("Collaboration not found");
  }

  return {
    data: {
      id: agreement.id,
      title: agreement.title,
      contentHtml: agreement.contentHtml,
      images: agreement.images,
      progressState: agreement.progressState,
      infoAgreementsGoal: agreement.infoAgreementsGoal,
      agreementsParticipant: agreement.agreementsParticipant,
      agreementsReview: agreement.agreementsReview,
      participantCount: agreement.participantCount,
      requestStoreId: agreement.requestStoreId,
      agreementsType: {
        id: agreement.agreementsType.id,
        value: agreement.agreementsType.value,
      },
      agreementsCategory: {
        id: agreement.agreementsCategory.id,
        value: agreement.agreementsCategory.value,
      },
      requestStore: {
        id: agreement.requestStore.id,
        name: agreement.requestStore.name,
        thumbnail: agreement.requestStore.thumbnail,
        address: agreement.requestStore.address,
        latitude: agreement.requestStore.latitude,
        longitude: agreement.requestStore.longitude,
        phone: agreement.requestStore.phone,
        businessHours: agreement.requestStore.businessHours,
        homepageLink: agreement.requestStore.homepageLink,
        instagramLink: agreement.requestStore.instagramLink,
        naverBlogLink: agreement.requestStore.naverBlogLink,
        naverPlaceLink: agreement.requestStore.naverPlaceLink,
        etcLinks: agreement.requestStore.etcLinks,
        images: agreement.requestStore.images,
        infoStoreCategory: agreement.requestStore.infoStoreCategory,
        infoStoreType: agreement.requestStore.infoStoreType,
      },
    },
    resultCode: 999999,
    message: "협업 상세 조회 성공",
  };
};

export const mockCollaborationGoals = [
  "지역 내 브랜드 인지도를 높여요",
  "매출 증가를 기대할 수 있어요",
  "새로운 고객층을 확보해요",
];

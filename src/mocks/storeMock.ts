import {
  Store,
  GetStoreRequest,
  GetStoreResponse,
  GetStoreUniqueResponse,
} from "@/entities/store";
import {
  InfoStoreCategory,
  InfoStoreSummaryCategory,
  InfoStoreSummaryType,
  InfoStoreType,
  STORE_BUSINESS_TYPE,
  STORE_STATE,
  StoreSummary,
} from "@/entities/store/types";
import { usersMock } from "./userMock";

const businessTypes = Object.values(
  STORE_BUSINESS_TYPE
) as STORE_BUSINESS_TYPE[];
const stateTypes = Object.values(STORE_STATE) as STORE_STATE[];

// 상점
const storesMock: Store[] = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  storeId: 100 + i,
  crawlerUrl: `https://store.example.com/${i + 1}`,
  name: `상점명 ${i + 1}`,
  businessType: businessTypes[i % businessTypes.length],
  address: `서울시 강남구 가게로 ${i + 1}길`,
  phone: `010-1234-${String(1000 + i)}`,
  thumbnail: "https://placehold.co/600x400/png",
  businessHours: "11:00 ~ 19:00",
  homepageLink: `https://naver.com/store${i + 1}`,
  instagramLink: `https://instagram.com/store${i + 1}`,
  naverBlogLink: `https://naver.com/store${i + 1}`,
  naverPlaceLink: `https://naver.com/store${i + 1}`,
  etcLinks: [`https://instagram.com/store${i + 1}`],
  images: ["https://placehold.co/600x400/png"],
  content:
    "저희 상점은 지역 소상공인과 함께하는 정직한 식자재를 사용하여 매일 신선한 음식을 제공합니다. 따뜻한 분위기와 친절한 서비스로 누구나 편안하게 방문할 수 있는 공간을 지향하며, 고객 한 분 한 분의 만족을 최우선으로 생각합니다. 앞으로도 변함없는 품질과 정성으로 보답하겠습니다.",
  reviewImages: ["https://placehold.co/600x400/png"],
  merchantNumber: `000-12-${1000 + i}`,
  latitude: 0.0,
  longitude: 0.0,
  state: stateTypes[i % stateTypes.length],
  isBaged: true,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  deletedAt: null,

  user: [usersMock[i]],

  infoStoreCategory: [],
  infoStoreType: [],

  AgreementsParticipant: [],

  storeSummary: [],
  storeLike: [],
  agreementsReview: [],
}));

// 상점 카테고리
export const infoStoreCategoriesMock: InfoStoreCategory[] = Array.from(
  { length: 6 },
  (_, i) => {
    const type = infoStoreTypesMock[i % infoStoreTypesMock.length];
    return {
      id: i + 1,
      value: `상점카테고리 ${i + 1}`,
      storeTypeId: type.id,
      storeType: type,
      stores: [],
      createdAt: new Date(Date.now() - i * 1000 * 60 * 60 * 24).toISOString(),
    };
  }
);

// 상점 타입
export const infoStoreTypesMock: InfoStoreType[] = Array.from(
  { length: 3 },
  (_, i) => ({
    id: i + 1,
    value: `상점타입 ${i + 1}`,
    createdAt: new Date(Date.now() - i * 1000 * 60 * 60 * 24).toISOString(),
    categories: [],
    Store: [],
  })
);

// 상점 요약 타입
export const infoStoreSummaryTypesMock: InfoStoreSummaryType[] = Array.from(
  { length: 3 },
  (_, i) => ({
    id: i + 1,
    value: `요약타입 ${i + 1}`,
    createdAt: new Date(Date.now() - i * 1000 * 60 * 60 * 24).toISOString(),
    storeSummary: [],
    storeSummaryCategory: [],
  })
);

// 상점 요약 카테고리
export const infoStoreSummaryCategoriesMock: InfoStoreSummaryCategory[] =
  Array.from({ length: 5 }, (_, i) => {
    const type =
      infoStoreSummaryTypesMock[i % infoStoreSummaryTypesMock.length];
    return {
      id: i + 1,
      value: `요약카테고리 ${i + 1}`,
      storeSummaryTypeId: type.id,
      storeSummaryType: type,
      createdAt: new Date(Date.now() - i * 1000 * 60 * 60 * 24).toISOString(),
      StoreSummary: [],
    };
  });

// 상점 요약 정보
export const storeSummariesMock: StoreSummary[] = Array.from(
  { length: 10 },
  (_, i) => {
    const summaryType =
      infoStoreSummaryTypesMock[i % infoStoreSummaryTypesMock.length];
    const summaryCategory =
      infoStoreSummaryCategoriesMock[i % infoStoreSummaryCategoriesMock.length];

    return {
      id: i + 1,
      value: `요약 내용 ${i + 1}`,
      storeId: (i % 10) + 1,
      storeSummaryTypeId: summaryType.id,
      storeSummaryCategoryId: summaryCategory.id,
      store: null,
      storeSummaryCategory: summaryCategory,
      storeSummaryType: summaryType,
      createdAt: new Date(Date.now() - i * 1000 * 60 * 60 * 24).toISOString(),
      updatedAt: new Date(
        Date.now() - i * 1000 * 60 * 60 * 24 + 3600
      ).toISOString(),
    };
  }
);

// 상점 좋아요
export const storeLikesMock: StoreLike[] = Array.from(
  { length: 20 },
  (_, i) => {
    const user = usersMock[i % usersMock.length];
    const store = storesMock[i % storesMock.length];

    return {
      id: i + 1,
      storeId: store.id,
      userId: user.id,
      store: store,
      user: user,
      createdAt: new Date(Date.now() - i * 1000 * 60 * 60 * 12).toISOString(),
    };
  }
);

/* ================================================================== */
export const mockGetStoreResponse = ({
  name,
  searchCategory,
  infoStoreCategoryId,
  page,
  take,
}: GetStoreRequest): GetStoreResponse => {
  let filtered = storesMock;

  // 키워드(상호명) 필터링
  if (name) {
    filtered = filtered.filter((store) =>
      store.name.toLowerCase().includes(name.toLowerCase())
    );
  }

  // 카테고리 필터링
  if (infoStoreCategoryId) {
    filtered = filtered.filter((store) =>
      store.infoStoreCategory.some((cat) => cat.id === infoStoreCategoryId)
    );
  }

  // searchCategory에 따른 정렬
  switch (searchCategory) {
    case "popular":
      filtered.sort(
        (a, b) => parseFloat(b.temperature) - parseFloat(a.temperature)
      );
      break;

    case "collaboOpen":
      filtered = filtered
        .filter((store) => store.state === "ENABLED")
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      break;

    case "collaboRecommendation":
      filtered.sort((a, b) => {
        const aReviews = a.storeReviewKeyword.reduce(
          (sum, k) => sum + k.count,
          0
        );
        const bReviews = b.storeReviewKeyword.reduce(
          (sum, k) => sum + k.count,
          0
        );
        return bReviews - aReviews;
      });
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
    message: `상점 ${filtered.length}개 중 ${paginated.length}개 조회 성공`,
  };
};

export const mockGetStoreUniqueResponse = (
  storeId: number
): GetStoreUniqueResponse => {
  const store = storesMock.find((s) => s.storeId === storeId);

  if (!store) {
    throw new Error("Store not found");
  }

  return {
    data: {
      ...store,
      storeOnReview: [
        {
          id: 1,
          count: 5 + Math.floor(Math.random() * 5),
          infoStoreReviewKeyword: {
            value: "친절해요",
          },
        },
        {
          id: 2,
          count: 3 + Math.floor(Math.random() * 3),
          infoStoreReviewKeyword: {
            value: "맛있어요",
          },
        },
      ],
    },
    resultCode: 999999,
    message: "상점 상세 조회 성공",
  };
};

import {
  Store,
  GetStoreParams,
  GetStoreUniqueResponse,
} from "@/entities/store";
import {
  GetStoreData,
  GetStoreUniqueParams,
  InfoStoreCategory,
  InfoStoreSummaryCategory,
  InfoStoreSummaryType,
  InfoStoreType,
  STORE_BUSINESS_TYPE,
  STORE_STATE,
  StoreSummary,
} from "@/entities/store/types";
import { PaginatedApiResponse } from "@/shared";

const businessTypes = Object.values(
  STORE_BUSINESS_TYPE
) as STORE_BUSINESS_TYPE[];
const stateTypes = Object.values(STORE_STATE) as STORE_STATE[];

// 상점 타입
export const infoStoreTypesMock: InfoStoreType[] = Array.from(
  { length: 2 },
  (_, i) => ({
    id: i + 1,
    value: `타입 ${i + 1}`,
    createdAt: new Date().toISOString(),
    categories: [],
    Store: [],
  })
);

// 상점 카테고리
export const infoStoreCategoriesMock: InfoStoreCategory[] = [];

let categoryId = 1;
infoStoreTypesMock.forEach((type) => {
  for (let j = 0; j < 2; j++) {
    const category = {
      id: categoryId,
      value: `카테고리 ${categoryId}`,
      storeTypeId: type.id,
      storeType: type,
      stores: [],
      createdAt: new Date().toISOString(),
    };
    type.categories.push(category);
    infoStoreCategoriesMock.push(category);
    categoryId++;
  }
});

// 상점 요약 타입
export const infoStoreSummaryTypesMock: InfoStoreSummaryType[] = Array.from(
  { length: 3 },
  (_, i) => ({
    id: i + 1,
    value: `요약타입 ${i + 1}`,
    createdAt: new Date().toISOString(),
    storeSummary: [],
    storeSummaryCategory: [],
  })
);

// 상점 요약 카테고리
export const infoStoreSummaryCategoriesMock: InfoStoreSummaryCategory[] = [];

let summaryCategoryId = 1;
infoStoreSummaryTypesMock.forEach((type) => {
  for (let j = 0; j < 2; j++) {
    const category = {
      id: summaryCategoryId,
      value: `요약 카테고리 ${summaryCategoryId}`,
      storeSummaryTypeId: type.id,
      storeSummaryType: type,
      createdAt: new Date().toISOString(),
      StoreSummary: [],
    };
    type.storeSummaryCategory.push(category);
    infoStoreSummaryCategoriesMock.push(category);
    summaryCategoryId++;
  }
});

// 상점
export const storesMock: Store[] = Array.from({ length: 100 }, (_, i) => {
  const type = infoStoreTypesMock[i % infoStoreTypesMock.length];
  const category = type.categories[0];

  const store: Store = {
    id: i + 1,
    storeId: 100 + i,
    crawlerUrl: `https://store.example.com/${i + 1}`,
    name: `상점명 ${i + 1}`,
    businessType: businessTypes[i % businessTypes.length],
    address: `서울시 강남구 가게로 ${i + 1}길`,
    phone: `010-1234-${String(1000 + i)}`,
    thumbnail: "https://placehold.co/600x400/png",
    businessHours: "11:00 - 19:00",
    homepageLink: `https://store${i + 1}.com`,
    instagramLink: `https://instagram.com/store${i + 1}`,
    naverBlogLink: `https://naver.com/store${i + 1}`,
    naverPlaceLink: `https://naver.com/store${i + 1}`,
    etcLinks: [`https://instagram.com/store${i + 1}`],
    images: ["https://placehold.co/600x400/png"],
    content:
      "저희 상점은 지역 소상공인과 함께하는 정직한 식자재를 사용하여 매일 신선한 음식을 제공합니다. 따뜻한 분위기와 친절한 서비스로 누구나 편안하게 방문할 수 있는 공간을 지향하며, 고객 한 분 한 분의 만족을 최우선으로 생각합니다. 앞으로도 변함없는 품질과 정성으로 보답하겠습니다.",
    reviewImages: ["https://placehold.co/600x400/png"],
    merchantNumber: `000-12-${1000 + i}`,
    latitude: 37.5 + Math.random() * 0.01,
    longitude: 126.9 + Math.random() * 0.01,
    state: stateTypes[i % stateTypes.length],
    isBaged: i % 2 === 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    deletedAt: undefined,

    user: [],

    infoStoreCategory: [category],
    infoStoreType: [type],

    AgreementsParticipant: [],

    storeSummary: [],
    storeLike: [],
    agreementsReview: [],
  };

  type.Store.push(store);
  category.stores.push(store);

  return store;
});

// 상점 요약 정보
export const storeSummariesMock: StoreSummary[] =
  infoStoreSummaryCategoriesMock.map((cat, idx) => {
    const storeId = (idx % storesMock.length) + 1;
    const store = storesMock.find((s) => s.id === storeId)!;

    const summary = {
      id: idx + 1,
      value: `요약 내용 ${idx + 1}`,
      storeId,
      storeSummaryTypeId: cat.storeSummaryTypeId,
      storeSummaryCategoryId: cat.id,
      store,
      storeSummaryCategory: cat,
      storeSummaryType: cat.storeSummaryType,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    cat.StoreSummary.push(summary);
    cat.storeSummaryType.storeSummary.push(summary);
    return summary;
  });

/* ============================================================================
 * MOCK API HANDLER
 * ============================================================================
 */

/**
 * [GET] /stores
 * 상점 목록 조회
 */
export const mockGetStores = ({
  name,
  latitude,
  longitude,
  searchCategory,
  infoStoreCategoryId,
  page,
  take,
}: GetStoreParams): PaginatedApiResponse<GetStoreData> => {
  let filtered = storesMock;

  // 키워드(상호명) 필터링
  if (name) {
    filtered = filtered.filter((store) =>
      store.name.toLowerCase().includes(name.toLowerCase())
    );
  }

  // 위도/경도 정확히 일치하는 값 필터
  if (latitude !== undefined && longitude !== undefined) {
    filtered = filtered.filter(
      (store) => store.latitude === latitude && store.longitude === longitude
    );
  }

  // 카테고리 필터링
  if (infoStoreCategoryId) {
    filtered = filtered.filter((store) =>
      store.infoStoreCategory.some((cat) => cat.id === infoStoreCategoryId)
    );
  }

  // 검색 카테고리별 정렬
  switch (searchCategory) {
    case "popular":
      filtered = filtered.sort(
        (a, b) => (b.storeLike?.length ?? 0) - (a.storeLike?.length ?? 0)
      );
      break;

    case "collaboOpen":
      filtered = filtered
        .filter((store) => store.state === stateTypes[0])
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      break;

    case "collaboRecommendation":
      filtered = filtered.sort((a, b) => {
        const aCount =
          a.storeSummary?.reduce((sum, s) => sum + (s.value ? 1 : 0), 0) ?? 0;
        const bCount =
          b.storeSummary?.reduce((sum, s) => sum + (s.value ? 1 : 0), 0) ?? 0;
        return bCount - aCount;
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

/**
 * [GET] /stores/{id}
 * 상점 단일 조회
 */
export const mockGetStoresUnique = ({
  id,
}: GetStoreUniqueParams): GetStoreUniqueResponse => {
  const store = storesMock.find((s) => s.storeId === id);

  if (!store) {
    throw new Error("Store not found");
  }

  return {
    data: store,
    resultCode: 999999,
    message: "상점 상세 조회 성공",
  };
};

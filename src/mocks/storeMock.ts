import {
  Store,
  GetStoreParams,
  GetStoreData,
  GetStoreUniqueParams,
  GetStoreUniqueData,
  InfoStoreCategory,
  InfoStoreType,
  STORE_BUSINESS_TYPE,
  STORE_STATE,
} from "@/entities/store/types";
import { ApiResponse, PaginatedApiResponse } from "@/shared";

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
      createdAt: new Date().toISOString(),
    };
    type.categories.push(category);
    infoStoreCategoriesMock.push(category);
    categoryId++;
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
    deletedAt: null,

    user: [],

    infoStoreCategory: [category],
    infoStoreType: [type],

    agreements: [],
    agreementsParticipant: [],

    storeLike: [],
    agreementsReviewWrite: [],
    agreementsReviewTarget: [],
  };

  return store;
});

/* =========================================================================
 * MOCK API HANDLER
 * ========================================================================= */

/**
 * [GET] /stores
 * 상점 목록 조회
 */
export const mockGetStores = (
  params: GetStoreParams
): PaginatedApiResponse<GetStoreData> => {
  const { search, latitude, longitude, page, take, storeTypeId, sort } = params;
  let filtered = storesMock;

  // 키워드(상호명) 필터링
  if (search) {
    filtered = filtered.filter((store) =>
      store.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  // 위도/경도 정확히 일치하는 값 필터
  if (latitude !== undefined && longitude !== undefined) {
    filtered = filtered.filter(
      (store) => store.latitude === latitude && store.longitude === longitude
    );
  }

  // 카테고리 필터링
  if (storeTypeId) {
    filtered = filtered.filter((store) =>
      store.infoStoreCategory.some((cat) => cat.storeTypeId === storeTypeId)
    );
  }

  // 검색 카테고리별 정렬
  switch (sort) {
    case "POPULARITY:DESC":
      filtered = filtered.sort(
        (a, b) => (b.storeLike?.length ?? 0) - (a.storeLike?.length ?? 0)
      );
      break;

    case "CREATED_AT:DESC":
      filtered = filtered.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      break;

    case "RECOMMEND:DESC":
      filtered = filtered.sort((a, b) => {
        const aCount = a.agreements?.length || 0;
        const bCount = b.agreements?.length || 0;
        return bCount - aCount;
      });
      break;
  }

  const start = (page - 1) * take;
  const end = start + take;
  const paginated = filtered.slice(start, end);

  // GetStoreData는 배열 타입이므로 그대로 반환
  const data: GetStoreData = paginated.map((store) => ({
    id: store.id,
    name: store.name,
    address: store.address,
    thumbnail: store.thumbnail,
    latitude: store.latitude,
    longitude: store.longitude,
    state: store.state,
    isBaged: store.isBaged,
    infoStoreCategory: store.infoStoreCategory,
    infoStoreType: store.infoStoreType,
    agreements: store.agreements,
  }));

  return {
    data: data,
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
export const mockGetStoresUnique = (
  params: GetStoreUniqueParams
): ApiResponse<GetStoreUniqueData> => {
  const { id } = params;
  const store = storesMock.find((s) => s.id === id);

  if (!store) {
    throw new Error("Store not found");
  }

  const data: GetStoreUniqueData = {
    id: store.id,
    name: store.name,
    address: store.address,
    thumbnail: store.thumbnail,
    phone: store.phone,
    images: store.images,
    homepageLink: store.homepageLink,
    instagramLink: store.instagramLink,
    naverBlogLink: store.naverBlogLink,
    naverPlaceLink: store.naverPlaceLink,
    etcLinks: store.etcLinks,
    businessHours: store.businessHours,
    content: store.content,
    infoStoreCategory: store.infoStoreCategory,
    infoStoreType: store.infoStoreType,
    _count: {
      storeLike: store.storeLike?.length || 0,
    },
  };

  return {
    data: data,
    resultCode: 999999,
    message: "상점 상세 조회 성공",
  };
};

export const mockGetStoreUniqueData: GetStoreUniqueData = {
  id: storesMock[0].id,
  name: storesMock[0].name,
  address: storesMock[0].address,
  thumbnail: storesMock[0].thumbnail,
  phone: storesMock[0].phone,
  images: storesMock[0].images,
  homepageLink: storesMock[0].homepageLink,
  instagramLink: storesMock[0].instagramLink,
  naverBlogLink: storesMock[0].naverBlogLink,
  naverPlaceLink: storesMock[0].naverPlaceLink,
  etcLinks: storesMock[0].etcLinks,
  businessHours: storesMock[0].businessHours,
  content: storesMock[0].content,
  infoStoreCategory: storesMock[0].infoStoreCategory,
  infoStoreType: storesMock[0].infoStoreType,
  _count: {
    storeLike: storesMock[0].storeLike?.length || 0,
  },
};

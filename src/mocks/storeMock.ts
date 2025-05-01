import {
  GetStoreData,
  GetStoreRequest,
  GetStoreResponse,
  GetStoreUniqueResponse,
} from "@/entities/store";

const allData: GetStoreData[] = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  storeId: 100 + i,
  crawlerUrl: `https://store.example.com/${i + 1}`,
  name: `테스트 상점 ${i + 1}`,
  businessType: ["SMALL_BUSINESS", "FRANCHISE"][i % 2],
  address: `서울시 강남구 가게로 ${i + 1}길`,
  phone: `010-1234-${String(1000 + i)}`,
  thumbnail: "https://placehold.co/600x400/png",
  snsLinks: [
    `https://instagram.com/store${i + 1}`,
    `https://naver.com/store${i + 1}`,
  ],
  images: ["https://placehold.co/600x400/png"],
  content: `이 상점은 테스트용으로 작성된 설명입니다. 이 상점은 테스트용으로 작성된 설명입니다. 이 상점은 테스트용으로 작성된 설명입니다. 이 상점은 테스트용으로 작성된 설명입니다.이 상점은 테스트용으로 작성된 설명입니다. 이 상점은 테스트용으로 작성된 설명입니다.이 상점은 테스트용으로 작성된 설명입니다. 이 상점은 테스트용으로 작성된 설명입니다.이 상점은 테스트용으로 작성된 설명입니다. 이 상점은 테스트용으로 작성된 설명입니다. 상점 번호: ${
    i + 1
  }`,
  reviewImages: ["https://placehold.co/600x400/png"],
  merchantNumber: `000-12-${1000 + i}`,
  state: ["ENABLED", "DISABLED"][i % 2],
  temperature: `${36.0 + Number((Math.random() * 3).toFixed(1))}`,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  deletedAt: null,
  user: {
    id: i + 1,
    oAuthId: `oauth-${i + 1}`,
    loginId: `login-store-${i + 1}`,
    name: `사장님 ${i + 1}`,
    nickname: `닉네임${i + 1}`,
    email: `store${i + 1}@example.com`,
    phoneNumber: `010-5678-${String(1000 + i)}`,
    profileImageUrl: "https://placehold.co/600x400/png",
    type: ["DEFAULT", "KAKAO", "GOOGLE", "NAVER", "APPLE"][i % 5],
    role: ["SOCIAL_GUEST", "USER"][i % 2],
    os: ["IOS", "ANDROID", "WEB"][i % 3],
    isAgreedTermsOfService: true,
    state: "ENABLED",
    joinType: "CONNECT",
    storeId: 100 + i,
    lastLoginAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    deletedAt: new Date().toISOString(),
  },
  storeReviewKeyword: [
    { id: 1, count: 3 + i },
    { id: 2, count: 1 + i },
  ],
  infoStoreCategory: [
    {
      id: (i % 5) + 1,
      value: ["카페", "음식점", "베이커리", "편의점", "헬스장"][i % 5],
    },
  ],
}));

export const mockGetStoreResponse = ({
  name,
  searchCategory,
  infoStoreCategoryId,
  page,
  take,
}: GetStoreRequest): GetStoreResponse => {
  let filtered = allData;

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
  const store = allData.find((s) => s.storeId === storeId);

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

export interface GetStoreRequest {
  name?: string;
  latitude?: number;
  longitude?: number;
  searchCategory?: "popular" | "collaboOpen" | "collaboRecommendation";
  infoStoreCategoryId?: number;
  page: number;
  take: number;
}

export interface GetStoreData {
  id: number;
  storeId: number;
  crawlerUrl: string;
  name: string;
  businessType: string;
  address: string;
  phone: string;
  thumbnail: string;
  snsLinks: string[];
  images: string[];
  content: string;
  reviewImages: string[];
  merchantNumber: string;
  state: string;
  temperature: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  user: {
    id: number;
    oAuthId: string;
    loginId: string;
    name: string;
    nickname: string;
    email: string;
    phoneNumber: string;
    profileImageUrl: string;
    type: string;
    role: string;
    os: string;
    isAgreedTermsOfService: boolean;
    state: string;
    joinType: string;
    storeId: number;
    lastLoginAt: string;
    createdAt: string;
    updatedAt: string;
    deletedAt: string;
  };
  storeReviewKeyword: {
    id: number;
    count: number;
  }[];
  infoStoreCategory: {
    id: number;
    value: string;
  }[];
}

export interface GetStoreResponse {
  data: GetStoreData[];
  meta: {
    currentPage: number;
    currentTake: number;
    totalPage: number;
    totalCount: number;
  };
  resultCode: number;
  message: string;
}

export interface GetStoreUniqueResponse {
  data: GetStoreData & {
    storeOnReview: {
      id: number;
      count: number;
      infoStoreReviewKeyword: {
        value: string;
      };
    }[];
  };
  resultCode: number;
  message: string;
}

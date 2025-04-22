// -------------------- 타입 정의 --------------------
export interface StoreUser {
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
}

export interface StoreReviewKeyword {
  id: number;
  count: number;
}

export interface InfoStoreCategory {
  id: number;
  value: string;
}

export interface StoreItem {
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
  deletedAt: string;
  user: StoreUser;
  storeReviewKeyword: StoreReviewKeyword[];
  infoStoreCategory: InfoStoreCategory[];
}

// -------------------- 내부 상태 --------------------
export const stores: StoreItem[] = [
  {
    id: 1,
    storeId: 100,
    crawlerUrl: "https://store.example.com/1",
    name: "테스트상점 1",
    businessType: "SMALL_BUSINESS",
    address: "서울시 테스트구 1길",
    phone: "010-1234-5600",
    thumbnail: "/images/store1.jpg",
    snsLinks: ["https://instagram.com/store1"],
    images: ["/images/store1_1.jpg"],
    content: "테스트상점 소개글입니다.",
    reviewImages: ["/images/review1.jpg"],
    merchantNumber: "M999990001",
    state: "ENABLED",
    temperature: "36.5",
    createdAt: "2025-04-12T08:04:40.974068Z",
    updatedAt: "2025-04-12T08:04:40.974068Z",
    deletedAt: "",
    user: {
      id: 10,
      oAuthId: "oauth-test-1",
      loginId: "user1",
      name: "사장님1",
      nickname: "사장1",
      email: "user1@example.com",
      phoneNumber: "010-9999-8800",
      profileImageUrl: "/images/profile1.jpg",
      type: "DEFAULT",
      role: "OWNER",
      os: "IOS",
      isAgreedTermsOfService: true,
      state: "ENABLED",
      joinType: "CONNECT",
      storeId: 100,
      lastLoginAt: "2025-04-12T08:04:40.974068Z",
      createdAt: "2025-04-12T08:04:40.974068Z",
      updatedAt: "2025-04-12T08:04:40.974068Z",
      deletedAt: "",
    },
    storeReviewKeyword: [
      {
        id: 1,
        count: 3,
      },
    ],
    infoStoreCategory: [
      {
        id: 1,
        value: "테스트카테고리",
      },
    ],
  },
  {
    id: 2,
    storeId: 101,
    crawlerUrl: "https://store.example.com/2",
    name: "테스트상점 2",
    businessType: "SMALL_BUSINESS",
    address: "서울시 테스트구 2길",
    phone: "010-1234-5601",
    thumbnail: "/images/store2.jpg",
    snsLinks: ["https://instagram.com/store2"],
    images: ["/images/store2_1.jpg"],
    content: "테스트상점 소개글입니다.",
    reviewImages: ["/images/review2.jpg"],
    merchantNumber: "M999990002",
    state: "ENABLED",
    temperature: "36.5",
    createdAt: "2025-04-12T08:04:40.974068Z",
    updatedAt: "2025-04-12T08:04:40.974068Z",
    deletedAt: "",
    user: {
      id: 11,
      oAuthId: "oauth-test-2",
      loginId: "user2",
      name: "사장님2",
      nickname: "사장2",
      email: "user2@example.com",
      phoneNumber: "010-9999-8801",
      profileImageUrl: "/images/profile2.jpg",
      type: "DEFAULT",
      role: "OWNER",
      os: "IOS",
      isAgreedTermsOfService: true,
      state: "ENABLED",
      joinType: "CONNECT",
      storeId: 101,
      lastLoginAt: "2025-04-12T08:04:40.974068Z",
      createdAt: "2025-04-12T08:04:40.974068Z",
      updatedAt: "2025-04-12T08:04:40.974068Z",
      deletedAt: "",
    },
    storeReviewKeyword: [
      {
        id: 1,
        count: 4,
      },
    ],
    infoStoreCategory: [
      {
        id: 1,
        value: "테스트카테고리",
      },
    ],
  },
  {
    id: 3,
    storeId: 102,
    crawlerUrl: "https://store.example.com/3",
    name: "테스트상점 3",
    businessType: "SMALL_BUSINESS",
    address: "서울시 테스트구 3길",
    phone: "010-1234-5602",
    thumbnail: "/images/store3.jpg",
    snsLinks: ["https://instagram.com/store3"],
    images: ["/images/store3_1.jpg"],
    content: "테스트상점 소개글입니다.",
    reviewImages: ["/images/review3.jpg"],
    merchantNumber: "M999990003",
    state: "ENABLED",
    temperature: "36.5",
    createdAt: "2025-04-12T08:04:40.974068Z",
    updatedAt: "2025-04-12T08:04:40.974068Z",
    deletedAt: "",
    user: {
      id: 12,
      oAuthId: "oauth-test-3",
      loginId: "user3",
      name: "사장님3",
      nickname: "사장3",
      email: "user3@example.com",
      phoneNumber: "010-9999-8802",
      profileImageUrl: "/images/profile3.jpg",
      type: "DEFAULT",
      role: "OWNER",
      os: "IOS",
      isAgreedTermsOfService: true,
      state: "ENABLED",
      joinType: "CONNECT",
      storeId: 102,
      lastLoginAt: "2025-04-12T08:04:40.974068Z",
      createdAt: "2025-04-12T08:04:40.974068Z",
      updatedAt: "2025-04-12T08:04:40.974068Z",
      deletedAt: "",
    },
    storeReviewKeyword: [
      {
        id: 1,
        count: 5,
      },
    ],
    infoStoreCategory: [
      {
        id: 1,
        value: "테스트카테고리",
      },
    ],
  },
  {
    id: 4,
    storeId: 103,
    crawlerUrl: "https://store.example.com/4",
    name: "테스트상점 4",
    businessType: "SMALL_BUSINESS",
    address: "서울시 테스트구 4길",
    phone: "010-1234-5603",
    thumbnail: "/images/store4.jpg",
    snsLinks: ["https://instagram.com/store4"],
    images: ["/images/store4_1.jpg"],
    content: "테스트상점 소개글입니다.",
    reviewImages: ["/images/review4.jpg"],
    merchantNumber: "M999990004",
    state: "ENABLED",
    temperature: "36.5",
    createdAt: "2025-04-12T08:04:40.974068Z",
    updatedAt: "2025-04-12T08:04:40.974068Z",
    deletedAt: "",
    user: {
      id: 13,
      oAuthId: "oauth-test-4",
      loginId: "user4",
      name: "사장님4",
      nickname: "사장4",
      email: "user4@example.com",
      phoneNumber: "010-9999-8803",
      profileImageUrl: "/images/profile4.jpg",
      type: "DEFAULT",
      role: "OWNER",
      os: "IOS",
      isAgreedTermsOfService: true,
      state: "ENABLED",
      joinType: "CONNECT",
      storeId: 103,
      lastLoginAt: "2025-04-12T08:04:40.974068Z",
      createdAt: "2025-04-12T08:04:40.974068Z",
      updatedAt: "2025-04-12T08:04:40.974068Z",
      deletedAt: "",
    },
    storeReviewKeyword: [
      {
        id: 1,
        count: 6,
      },
    ],
    infoStoreCategory: [
      {
        id: 1,
        value: "테스트카테고리",
      },
    ],
  },
  {
    id: 5,
    storeId: 104,
    crawlerUrl: "https://store.example.com/5",
    name: "테스트상점 5",
    businessType: "SMALL_BUSINESS",
    address: "서울시 테스트구 5길",
    phone: "010-1234-5604",
    thumbnail: "/images/store5.jpg",
    snsLinks: ["https://instagram.com/store5"],
    images: ["/images/store5_1.jpg"],
    content: "테스트상점 소개글입니다.",
    reviewImages: ["/images/review5.jpg"],
    merchantNumber: "M999990005",
    state: "ENABLED",
    temperature: "36.5",
    createdAt: "2025-04-12T08:04:40.974068Z",
    updatedAt: "2025-04-12T08:04:40.974068Z",
    deletedAt: "",
    user: {
      id: 14,
      oAuthId: "oauth-test-5",
      loginId: "user5",
      name: "사장님5",
      nickname: "사장5",
      email: "user5@example.com",
      phoneNumber: "010-9999-8804",
      profileImageUrl: "/images/profile5.jpg",
      type: "DEFAULT",
      role: "OWNER",
      os: "IOS",
      isAgreedTermsOfService: true,
      state: "ENABLED",
      joinType: "CONNECT",
      storeId: 104,
      lastLoginAt: "2025-04-12T08:04:40.974068Z",
      createdAt: "2025-04-12T08:04:40.974068Z",
      updatedAt: "2025-04-12T08:04:40.974068Z",
      deletedAt: "",
    },
    storeReviewKeyword: [
      {
        id: 1,
        count: 7,
      },
    ],
    infoStoreCategory: [
      {
        id: 1,
        value: "테스트카테고리",
      },
    ],
  },
  {
    id: 6,
    storeId: 105,
    crawlerUrl: "https://store.example.com/6",
    name: "테스트상점 6",
    businessType: "SMALL_BUSINESS",
    address: "서울시 테스트구 6길",
    phone: "010-1234-5605",
    thumbnail: "/images/store6.jpg",
    snsLinks: ["https://instagram.com/store6"],
    images: ["/images/store6_1.jpg"],
    content: "테스트상점 소개글입니다.",
    reviewImages: ["/images/review6.jpg"],
    merchantNumber: "M999990006",
    state: "ENABLED",
    temperature: "36.5",
    createdAt: "2025-04-12T08:04:40.974068Z",
    updatedAt: "2025-04-12T08:04:40.974068Z",
    deletedAt: "",
    user: {
      id: 15,
      oAuthId: "oauth-test-6",
      loginId: "user6",
      name: "사장님6",
      nickname: "사장6",
      email: "user6@example.com",
      phoneNumber: "010-9999-8805",
      profileImageUrl: "/images/profile6.jpg",
      type: "DEFAULT",
      role: "OWNER",
      os: "IOS",
      isAgreedTermsOfService: true,
      state: "ENABLED",
      joinType: "CONNECT",
      storeId: 105,
      lastLoginAt: "2025-04-12T08:04:40.974068Z",
      createdAt: "2025-04-12T08:04:40.974068Z",
      updatedAt: "2025-04-12T08:04:40.974068Z",
      deletedAt: "",
    },
    storeReviewKeyword: [
      {
        id: 1,
        count: 8,
      },
    ],
    infoStoreCategory: [
      {
        id: 1,
        value: "테스트카테고리",
      },
    ],
  },
  {
    id: 7,
    storeId: 106,
    crawlerUrl: "https://store.example.com/7",
    name: "테스트상점 7",
    businessType: "SMALL_BUSINESS",
    address: "서울시 테스트구 7길",
    phone: "010-1234-5606",
    thumbnail: "/images/store7.jpg",
    snsLinks: ["https://instagram.com/store7"],
    images: ["/images/store7_1.jpg"],
    content: "테스트상점 소개글입니다.",
    reviewImages: ["/images/review7.jpg"],
    merchantNumber: "M999990007",
    state: "ENABLED",
    temperature: "36.5",
    createdAt: "2025-04-12T08:04:40.974068Z",
    updatedAt: "2025-04-12T08:04:40.974068Z",
    deletedAt: "",
    user: {
      id: 16,
      oAuthId: "oauth-test-7",
      loginId: "user7",
      name: "사장님7",
      nickname: "사장7",
      email: "user7@example.com",
      phoneNumber: "010-9999-8806",
      profileImageUrl: "/images/profile7.jpg",
      type: "DEFAULT",
      role: "OWNER",
      os: "IOS",
      isAgreedTermsOfService: true,
      state: "ENABLED",
      joinType: "CONNECT",
      storeId: 106,
      lastLoginAt: "2025-04-12T08:04:40.974068Z",
      createdAt: "2025-04-12T08:04:40.974068Z",
      updatedAt: "2025-04-12T08:04:40.974068Z",
      deletedAt: "",
    },
    storeReviewKeyword: [
      {
        id: 1,
        count: 9,
      },
    ],
    infoStoreCategory: [
      {
        id: 1,
        value: "테스트카테고리",
      },
    ],
  },
  {
    id: 8,
    storeId: 107,
    crawlerUrl: "https://store.example.com/8",
    name: "테스트상점 8",
    businessType: "SMALL_BUSINESS",
    address: "서울시 테스트구 8길",
    phone: "010-1234-5607",
    thumbnail: "/images/store8.jpg",
    snsLinks: ["https://instagram.com/store8"],
    images: ["/images/store8_1.jpg"],
    content: "테스트상점 소개글입니다.",
    reviewImages: ["/images/review8.jpg"],
    merchantNumber: "M999990008",
    state: "ENABLED",
    temperature: "36.5",
    createdAt: "2025-04-12T08:04:40.974068Z",
    updatedAt: "2025-04-12T08:04:40.974068Z",
    deletedAt: "",
    user: {
      id: 17,
      oAuthId: "oauth-test-8",
      loginId: "user8",
      name: "사장님8",
      nickname: "사장8",
      email: "user8@example.com",
      phoneNumber: "010-9999-8807",
      profileImageUrl: "/images/profile8.jpg",
      type: "DEFAULT",
      role: "OWNER",
      os: "IOS",
      isAgreedTermsOfService: true,
      state: "ENABLED",
      joinType: "CONNECT",
      storeId: 107,
      lastLoginAt: "2025-04-12T08:04:40.974068Z",
      createdAt: "2025-04-12T08:04:40.974068Z",
      updatedAt: "2025-04-12T08:04:40.974068Z",
      deletedAt: "",
    },
    storeReviewKeyword: [
      {
        id: 1,
        count: 10,
      },
    ],
    infoStoreCategory: [
      {
        id: 1,
        value: "테스트카테고리",
      },
    ],
  },
  {
    id: 9,
    storeId: 108,
    crawlerUrl: "https://store.example.com/9",
    name: "테스트상점 9",
    businessType: "SMALL_BUSINESS",
    address: "서울시 테스트구 9길",
    phone: "010-1234-5608",
    thumbnail: "/images/store9.jpg",
    snsLinks: ["https://instagram.com/store9"],
    images: ["/images/store9_1.jpg"],
    content: "테스트상점 소개글입니다.",
    reviewImages: ["/images/review9.jpg"],
    merchantNumber: "M999990009",
    state: "ENABLED",
    temperature: "36.5",
    createdAt: "2025-04-12T08:04:40.974068Z",
    updatedAt: "2025-04-12T08:04:40.974068Z",
    deletedAt: "",
    user: {
      id: 18,
      oAuthId: "oauth-test-9",
      loginId: "user9",
      name: "사장님9",
      nickname: "사장9",
      email: "user9@example.com",
      phoneNumber: "010-9999-8808",
      profileImageUrl: "/images/profile9.jpg",
      type: "DEFAULT",
      role: "OWNER",
      os: "IOS",
      isAgreedTermsOfService: true,
      state: "ENABLED",
      joinType: "CONNECT",
      storeId: 108,
      lastLoginAt: "2025-04-12T08:04:40.974068Z",
      createdAt: "2025-04-12T08:04:40.974068Z",
      updatedAt: "2025-04-12T08:04:40.974068Z",
      deletedAt: "",
    },
    storeReviewKeyword: [
      {
        id: 1,
        count: 11,
      },
    ],
    infoStoreCategory: [
      {
        id: 1,
        value: "테스트카테고리",
      },
    ],
  },
  {
    id: 10,
    storeId: 109,
    crawlerUrl: "https://store.example.com/10",
    name: "테스트상점 10",
    businessType: "SMALL_BUSINESS",
    address: "서울시 테스트구 10길",
    phone: "010-1234-5609",
    thumbnail: "/images/store10.jpg",
    snsLinks: ["https://instagram.com/store10"],
    images: ["/images/store10_1.jpg"],
    content: "테스트상점 소개글입니다.",
    reviewImages: ["/images/review10.jpg"],
    merchantNumber: "M999990010",
    state: "ENABLED",
    temperature: "36.5",
    createdAt: "2025-04-12T08:04:40.974068Z",
    updatedAt: "2025-04-12T08:04:40.974068Z",
    deletedAt: "",
    user: {
      id: 19,
      oAuthId: "oauth-test-10",
      loginId: "user10",
      name: "사장님10",
      nickname: "사장10",
      email: "user10@example.com",
      phoneNumber: "010-9999-8809",
      profileImageUrl: "/images/profile10.jpg",
      type: "DEFAULT",
      role: "OWNER",
      os: "IOS",
      isAgreedTermsOfService: true,
      state: "ENABLED",
      joinType: "CONNECT",
      storeId: 109,
      lastLoginAt: "2025-04-12T08:04:40.974068Z",
      createdAt: "2025-04-12T08:04:40.974068Z",
      updatedAt: "2025-04-12T08:04:40.974068Z",
      deletedAt: "",
    },
    storeReviewKeyword: [
      {
        id: 1,
        count: 12,
      },
    ],
    infoStoreCategory: [
      {
        id: 1,
        value: "테스트카테고리",
      },
    ],
  },
];

// -------------------- Mock API --------------------
// GET: /stores
export const getStoresMock = async ({
  name = "",
  page = 1,
  take = 10,
}: {
  name?: string;
  page?: number;
  take?: number;
}) => {
  const filtered = stores.filter((store) =>
    store.name.toLowerCase().includes(name.toLowerCase())
  );

  const start = (page - 1) * take;
  const data = filtered.slice(start, start + take);

  return {
    data,
    resultCode: 999999,
    message: "결과 메세지가 반환됩니다.",
  };
};

import { usersMock } from "@/mocks/userMock";
import { storesMock } from "@/mocks/storeMock";
import { agreementsMock } from "@/mocks/collaborationMock";
import { Store, StoreLike, GetStoreUniqueData } from "@/entities/store";
import {
  AgreementsLike,
  AgreementsParticipant,
  AgreementsParticipantState,
  AgreementsReview,
} from "@/entities/collaboration";
import { UserData } from "@/entities/user/types";

// ENUM
const participantStates = Object.values(
  AgreementsParticipantState
) as AgreementsParticipantState[];

const toGetStoreUniqueData = (store: Store): GetStoreUniqueData => ({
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
});

// === 협업 좋아요 생성 및 연결 ===
export const agreementsLikesMock: AgreementsLike[] = Array.from(
  { length: 100 },
  (_, i) => {
    const user = usersMock[i % usersMock.length];
    const agreement = agreementsMock[i % agreementsMock.length];

    const like: AgreementsLike = {
      id: i + 1,
      userId: user.id,
      user,
      agreementsId: agreement.id,
      createdAt: new Date().toISOString(),
    };

    user.agreementsLike.push(like);
    agreement.agreementsLike.push(like);

    return like;
  }
);

// === 협업 리뷰 생성 및 연결 ===
export const agreementsReviewsMock: AgreementsReview[] = Array.from(
  { length: 100 },
  (_, i) => {
    const store = storesMock[i % storesMock.length];
    const agreement = agreementsMock[i % agreementsMock.length];

    const review: AgreementsReview = {
      id: i + 1,
      value: `이 협업 정말 유익했어요! (${i + 1})`,
      images: ["https://placehold.co/200x150/png"],
      score: (i % 5) + 1,
      agreementsId: agreement.id,
      writeStoreId: store.id,
      writeStore: toGetStoreUniqueData(store),
      targetStoreId: store.id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      deletedAt: null,
    };

    store.agreementsReviewWrite.push(review);
    agreement.agreementsReview.push(review);

    return review;
  }
);

// === 협업 참여자 생성 및 연결 ===
export const agreementsParticipantsMock: AgreementsParticipant[] = Array.from(
  { length: 100 },
  (_, i) => {
    const store = storesMock[i % storesMock.length];
    const agreement = agreementsMock[i % agreementsMock.length];

    const participant: AgreementsParticipant = {
      id: i + 1,
      questionAnswerValue: `참여 동기 ${i + 1}`,
      state: participantStates[i % participantStates.length],
      agreementsId: agreement.id,
      participantStoreId: store.id,
      store,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      deletedAt: null,
      participantStore: toGetStoreUniqueData(store),
    };

    agreement.agreementsParticipant.push(participant);
    store.agreementsParticipant.push(participant);

    return participant;
  }
);

// === 상점 좋아요 생성 ===
export const storeLikesMock: StoreLike[] = Array.from(
  { length: 20 },
  (_, i) => {
    const user = usersMock[i % usersMock.length];
    const store = storesMock[i % storesMock.length];

    return {
      id: i + 1,
      storeId: store.id,
      userId: user.id,
      user,
      createdAt: new Date().toISOString(),
    };
  }
);

// === 유저 ↔ 상점 연결 ===
storesMock.forEach((store, i) => {
  const owner = usersMock[i % usersMock.length];
  store.user = [{ ...owner, authType: "EMAIL" } as unknown as UserData];
  owner.store.push(store);
});

// === 유저 ↔ 협업 요청 연결 ===
agreementsMock.forEach((agreement, i) => {
  const author = usersMock[i % usersMock.length];
  const store = storesMock[i % storesMock.length];
  agreement.requestStoreId = store.id;
  agreement.requestStore = store;
  author.agreements.push(agreement);
});

// === StoreLike ↔ 유저/상점 연결 ===
storeLikesMock.forEach((like) => {
  const user = usersMock.find((u) => u.id === like.userId)!;
  const store = storesMock.find((s) => s.id === like.storeId)!;

  like.user = user;

  user.storeLike.push(like);
  store.storeLike.push(like);
});

// === AgreementsLike ↔ 유저/협업 연결 ===
agreementsLikesMock.forEach((like) => {
  const user = usersMock.find((u) => u.id === like.userId)!;
  const agreement = agreementsMock.find((a) => a.id === like.agreementsId)!;

  like.user = user;

  user.agreementsLike.push(like);
  agreement.agreementsLike.push(like);
});

// === AgreementsReview ↔ 협업/상점 연결 ===
agreementsReviewsMock.forEach((review) => {
  const store = storesMock.find((s) => s.id === review.writeStoreId)!;
  const agreement = agreementsMock.find((a) => a.id === review.agreementsId)!;

  review.writeStore = toGetStoreUniqueData(store);

  store.agreementsReviewWrite.push(review);
  agreement.agreementsReview.push(review);
});

// === AgreementsParticipant ↔ 협업/상점 연결 ===
agreementsParticipantsMock.forEach((participant) => {
  const store = storesMock.find(
    (s) => s.id === participant.participantStoreId
  )!;
  const agreement = agreementsMock.find(
    (a) => a.id === participant.agreementsId
  )!;

  participant.store = store;
  participant.participantStore = toGetStoreUniqueData(store);

  store.agreementsParticipant.push(participant);
  agreement.agreementsParticipant.push(participant);
});

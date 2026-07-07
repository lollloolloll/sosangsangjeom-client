import { usersMock } from "@/mocks/userMock";
import { storesMock } from "@/mocks/storeMock";
import {
  agreementsMock,
  infoAgreementsCategoriesMock,
  infoAgreementsGoalsMock,
  infoAgreementsParticipantInputsMock,
  infoAgreementsTypesMock,
} from "@/mocks/collaborationMock";
import { StoreLike } from "@/entities/store";
import {
  AgreementsLike,
  AgreementsParticipant,
  AgreementsParticipantState,
  AgreementsReview,
} from "@/entities/collaboration";

// ENUM
const participantStates = Object.values(
  AgreementsParticipantState
) as AgreementsParticipantState[];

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
      agreements: agreement,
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
      agreements: agreement,
      writeStoreId: store.id,
      store,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      deletedAt: null,
    };

    store.agreementsReview.push(review);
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
      agreements: agreement,
      participantStoreId: store.id,
      store,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      deletedAt: null,
    };

    agreement.agreementsParticipant.push(participant);
    store.AgreementsParticipant.push(participant);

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
      store,
      userId: user.id,
      user,
      createdAt: new Date().toISOString(),
    };
  }
);

// === 유저 ↔ 상점 연결 ===
storesMock.forEach((store, i) => {
  const owner = usersMock[i % usersMock.length];
  store.user = [owner];
  owner.store.push(store);
});

// === 유저 ↔ 협업 요청 연결 ===
agreementsMock.forEach((agreement, i) => {
  const author = usersMock[i % usersMock.length];
  agreement.requestUserId = author.id;
  agreement.user = author;
  author.agreements.push(agreement);
});

// === StoreLike ↔ 유저/상점 연결 ===
storeLikesMock.forEach((like) => {
  const user = usersMock.find((u) => u.id === like.userId)!;
  const store = storesMock.find((s) => s.id === like.storeId)!;

  like.user = user;
  like.store = store;

  user.storeLike.push(like);
  store.storeLike.push(like);
});

// === AgreementsLike ↔ 유저/협업 연결 ===
agreementsLikesMock.forEach((like) => {
  const user = usersMock.find((u) => u.id === like.userId)!;
  const agreement = agreementsMock.find((a) => a.id === like.agreementsId)!;

  like.user = user;
  like.agreements = agreement;

  user.agreementsLike.push(like);
  agreement.agreementsLike.push(like);
});

// === AgreementsReview ↔ 협업/상점 연결 ===
agreementsReviewsMock.forEach((review) => {
  const store = storesMock.find((s) => s.id === review.writeStoreId)!;
  const agreement = agreementsMock.find((a) => a.id === review.agreementsId)!;

  review.store = store;
  review.agreements = agreement;

  store.agreementsReview.push(review);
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
  participant.agreements = agreement;

  store.AgreementsParticipant.push(participant);
  agreement.agreementsParticipant.push(participant);
});

// === InfoAgreementsType ↔ Agreements 연결 ===
infoAgreementsTypesMock.forEach((type) => {
  type.agreements = agreementsMock.filter(
    (a) => a.infoAgreementsTypeId === type.id
  );
});

// === InfoAgreementsCategory ↔ Agreements 연결 ===
infoAgreementsCategoriesMock.forEach((category) => {
  category.agreements = agreementsMock.filter(
    (a) => a.infoAgreementsCategoryId === category.id
  );
});

// === InfoAgreementsGoal ↔ Agreements 연결 ===
infoAgreementsGoalsMock.forEach((goal) => {
  goal.agreements = agreementsMock.filter((a) =>
    a.infoAgreementsGoal.some((g) => g.id === goal.id)
  );
});

// === InfoAgreementsParticipantInput ↔ Agreements 연결 ===
infoAgreementsParticipantInputsMock.forEach((input) => {
  input.agreements = agreementsMock.filter((a) =>
    a.infoAgreementsParticipantInput.some((inp) => inp.id === input.id)
  );
});

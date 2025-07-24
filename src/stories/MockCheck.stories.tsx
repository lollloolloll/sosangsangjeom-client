import React from "react";
import { Meta, StoryObj } from "@storybook/react";
import "@/mocks/setupMockRelations";
import { usersMock } from "@/mocks/userMock";

const meta: Meta = {
  title: "테스트/Mock 데이터 확인",
  component: UserMockCheck,
};

export default meta;
type Story = StoryObj<typeof UserMockCheck>;

function UserMockCheck() {
  const user = usersMock[0]; // 샘플 유저 하나

  return (
    <div>
      <div className="py-4">
        <p className="font-bold text-headline">사용자 정보</p>
        <p>ID: {user.id}</p>
        <p>이름: {user.name ?? "없음"}</p>
        <p>전화번호: {user.phoneNumber ?? "없음"}</p>
        <p>주소: {user.address ?? "없음"}</p>
        <p>가입 타입: {user.joinType ?? "없음"}</p>
        <p>상태: {user.state}</p>
      </div>

      <div className="py-4">
        <p className="font-bold text-headline">연결된 상점 정보</p>
        {user.store.length > 0 ? (
          <div>
            {user.store.map((store) => (
              <div key={store.id}>
                <p>상점 ID: {store.storeId}</p>
                <p>상점명: {store.name}</p>
                <p>주소: {store.address ?? "없음"}</p>
                <p>전화: {store.phone ?? "없음"}</p>
                <p>
                  상점 협업 리뷰 수:{" "}
                  {(store.agreementsReviewWrite?.length ?? 0) +
                    (store.agreementsReviewTarget?.length ?? 0)}
                </p>
                <p>상점 좋아요 수: {store.storeLike.length}</p>
                <br />
              </div>
            ))}
          </div>
        ) : (
          <p>상점 없음</p>
        )}
      </div>

      <div className="py-4">
        <p className="font-bold text-headline"> 작성한 협업 요청</p>
        {user.agreements.length > 0 ? (
          <div>
            {user.agreements.map((ag) => (
              <div key={ag.id}>
                <p>제목: {ag.title}</p>
                <p>참여 인원: {ag.participantCount}</p>
                <p>진행 상태: {ag.progressState}</p>
                <p>협업 좋아요 수: {ag.agreementsLike.length}</p>
                <p>협업 참여자 수: {ag.agreementsParticipant.length}</p>
                <p>협업 리뷰 수: {ag.agreementsReview.length}</p>
                <br />
              </div>
            ))}
          </div>
        ) : (
          <div>작성한 협업 없음</div>
        )}
      </div>

      <div className="py-4">
        <p className="font-bold text-headline">❤️ 내가 좋아요 누른 협업</p>
        {user.agreementsLike.length > 0 ? (
          <div>
            {user.agreementsLike.map((like) => (
              <div key={like.id}>
                <p>좋아요 ID: {like.id}</p>
                <p>협업 ID: {like.agreementsId}</p>
                <p>좋아요 날짜: {like.createdAt}</p>
                <br />
              </div>
            ))}
          </div>
        ) : (
          <div>좋아요 누른 협업 없음</div>
        )}
      </div>

      <div className="py-4">
        <p className="font-bold text-headline">❤️ 내가 좋아요 누른 상점</p>
        {user.storeLike.length > 0 ? (
          <div>
            {user.storeLike.map((like) => (
              <div key={like.id}>
                <p>좋아요 ID: {like.id}</p>
                <p>상점 ID: {like.storeId}</p>
                <p>좋아요 날짜: {like.createdAt}</p>
                <br />
              </div>
            ))}
          </div>
        ) : (
          <div>좋아요 누른 상점 없음</div>
        )}
      </div>
    </div>
  );
}

export const Default: Story = {
  render: () => <UserMockCheck />,
};

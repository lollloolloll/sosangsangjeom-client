// src/entities/collaboration/model/likeStore.ts
import { create } from "zustand";
import {
  getAgreementsLikesRequests,
  postAgreementsLikes, // POST API 직접 import
  // GetAgreementsLikesData, // 필요하다면 타입도 import
} from "@/entities/collaboration"; // API 파일 경로에 맞게 수정

interface CollaborationLikeState {
  likedIds: Set<number>;
  isInitialLoading: boolean;
  isToggling: boolean; // 좋아요 처리 중 상태
  fetchLikedIds: () => Promise<void>;
  toggleLike: (agreementId: number) => Promise<void>;
}

export const useLikeStore = create<CollaborationLikeState>((set, get) => ({
  likedIds: new Set(),
  isInitialLoading: true,
  isToggling: false, // isLiking 대신 사용할 상태

  /**
   * 사용자가 '좋아요'한 모든 협업 ID 목록을 가져와 스토어를 초기화합니다.
   */
  fetchLikedIds: async () => {
    // isInitialLoading 상태를 사용해 최초 한 번만 실행되도록 보장
    if (!get().isInitialLoading) return;

    try {
      // API 호출 시 파라미터가 필요하다면 여기에 추가해야 합니다.
      // 예: getAgreementsLikesRequests({ userId: 'current' })
      const response = await getAgreementsLikesRequests({}); // 파라미터가 없다면 빈 객체 전달

      // ★ 중요: API 응답 구조에 맞게 ID 배열을 추출해야 합니다.
      // 예시 1: response.data가 [1, 5, 20] 형태일 경우
      const ids = response.data;
      // 예시 2: response.data가 { likes: [ { id: 1 }, { id: 5 } ] } 형태일 경우
      // const ids = response.data.likes.map(like => like.id);

      // response.data가 GetAgreementsLikesData 타입이므로, 실제 ID 배열로 변환하는 과정이 필요합니다.
      // 실제 데이터 구조를 보고 이 부분을 수정해주세요.
      // 여기서는 response.data가 ID 배열이라고 가정하겠습니다.
      if (Array.isArray(ids)) {
        set({ likedIds: new Set(ids) });
      }
    } catch (error) {
      console.error("Failed to fetch liked IDs:", error);
    } finally {
      set({ isInitialLoading: false });
    }
  },

  /**
   * 특정 협업의 좋아요 상태를 토글합니다.
   * 이제 useCollaborationLike 훅에 의존하지 않습니다.
   */
  toggleLike: async (agreementId: number) => {
    // 이미 다른 좋아요 요청이 처리 중이면 중복 실행 방지
    if (get().isToggling) return;

    set({ isToggling: true });

    const originalLikedIds = new Set(get().likedIds);
    const isCurrentlyLiked = originalLikedIds.has(agreementId);

    // 1. UI를 먼저 업데이트 (Optimistic Update)
    set((state) => {
      const newLikedIds = new Set(state.likedIds);
      if (isCurrentlyLiked) {
        newLikedIds.delete(agreementId);
      } else {
        newLikedIds.add(agreementId);
      }
      return { likedIds: newLikedIds };
    });

    try {
      // 2. API 호출 (POST API가 좋아요/취소를 모두 처리한다고 가정)
      await postAgreementsLikes({ agreementsId: agreementId });

      // 성공 시 아무것도 안함 (이미 UI는 업데이트 됨)
    } catch (error) {
      console.error("Failed to toggle like, reverting UI:", error);
      // 3. API 호출 실패 시, 원래 상태로 롤백
      alert("요청 처리 중 오류가 발생했습니다. 다시 시도해주세요.");
      set({ likedIds: originalLikedIds });
    } finally {
      // 4. API 요청이 끝나면 토글 상태 해제
      set({ isToggling: false });
    }
  },
}));

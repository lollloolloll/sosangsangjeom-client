// src/entities/collaboration/model/likeStore.ts
import { create } from "zustand";
import { getMyLikedAgreementIds } from "@/api/collaboration"; // 이 API는 실제 프로젝트에 맞게 가져오세요
import { useCollaborationLike } from "@/entities/collaboration"; // 기존 좋아요 토글 훅

interface CollaborationLikeState {
  likedIds: Set<number>;
  isInitialLoading: boolean;
  fetchLikedIds: () => Promise<void>;
  toggleLike: (agreementId: number) => Promise<void>;
}

// 좋아요 토글 API를 스토어 외부에서 가져옵니다.
// 이렇게 하면 API 로직과 상태 관리 로직이 분리됩니다.
const { toggleLike: apiToggleLike, isLiking } = useCollaborationLike.getState();

export const useLikeStore = create<CollaborationLikeState>((set, get) => ({
  likedIds: new Set(),
  isInitialLoading: true,

  /**
   * 사용자가 '좋아요'한 모든 협업 ID 목록을 가져와 스토어를 초기화합니다.
   * 앱 로딩 시 한 번만 호출하면 됩니다.
   */
  fetchLikedIds: async () => {
    if (!get().isInitialLoading) return; // 중복 호출 방지
    try {
      // 백엔드에서 [10, 25, 42] 와 같은 ID 배열을 받아옵니다.
      const ids = await getMyLikedAgreementIds();
      set({ likedIds: new Set(ids), isInitialLoading: false });
    } catch (error) {
      console.error("Failed to fetch liked IDs:", error);
      set({ isInitialLoading: false }); // 에러가 나도 로딩 상태는 종료
    }
  },

  /**
   * 특정 협업의 좋아요 상태를 토글합니다.
   * UI 즉시 반응을 위해 Optimistic Update를 적용합니다.
   */
  toggleLike: async (agreementId: number) => {
    if (isLiking) return;

    const originalLikedIds = new Set(get().likedIds);

    // 1. UI를 먼저 업데이트 (Optimistic Update)
    set((state) => {
      const newLikedIds = new Set(state.likedIds);
      if (newLikedIds.has(agreementId)) {
        newLikedIds.delete(agreementId);
      } else {
        newLikedIds.add(agreementId);
      }
      return { likedIds: newLikedIds };
    });

    try {
      // 2. API 호출
      const success = await apiToggleLike(agreementId);
      if (!success) {
        // 3. API 호출 실패 시, 원래 상태로 롤백
        throw new Error("API call failed");
      }
    } catch (error) {
      console.error("Failed to toggle like, reverting UI:", error);
      // 롤백
      set({ likedIds: originalLikedIds });
    }
  },
}));

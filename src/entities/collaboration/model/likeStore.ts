import { create } from "zustand";
import {
  getAgreementsLikesRequests,
  postAgreementsLikes,
} from "@/entities/collaboration";

interface CollaborationLikeState {
  likedIds: Set<number>;
  isInitialLoading: boolean;
  isToggling: boolean;
  fetchLikedIds: () => Promise<void>;
  toggleLike: (agreementId: number) => Promise<void>;
}

export const useLikeStore = create<CollaborationLikeState>((set, get) => ({
  likedIds: new Set(),
  isInitialLoading: true,
  isToggling: false,

  fetchLikedIds: async () => {
    if (get().isInitialLoading === false) return;

    set({ isInitialLoading: true });

    try {
      const response = await getAgreementsLikesRequests({});

      if (response && response.data && Array.isArray(response.data)) {
        const ids = response.data.map((item) => item.agreementsId);

        set({ likedIds: new Set(ids) });
      }
    } catch (error) {
      console.error("Failed to fetch liked IDs:", error);
      set({ likedIds: new Set() });
    } finally {
      set({ isInitialLoading: false });
    }
  },

  toggleLike: async (agreementId: number) => {
    if (get().isToggling) return;

    set({ isToggling: true });

    const originalLikedIds = new Set(get().likedIds);
    const isCurrentlyLiked = originalLikedIds.has(agreementId);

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
      await postAgreementsLikes({ agreementsId: agreementId });
    } catch (error) {
      console.error("Failed to toggle like, reverting UI:", error);
      alert("요청 처리 중 오류가 발생했습니다. 다시 시도해주세요.");
      set({ likedIds: originalLikedIds });
    } finally {
      set({ isToggling: false });
    }
  },
}));

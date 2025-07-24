import { create } from "zustand";
import { GetStoreUniqueData, Store } from "../types";
import {
  GetAgreementsUniqueData,
  GetAgreementsReviewsData,
} from "@/entities/collaboration";

interface StoreDetailState {
  store: GetStoreUniqueData | null;
  agreements: GetAgreementsUniqueData[] | null;
  reviews: GetAgreementsReviewsData[] | null;
  recommendedStores: Store[] | null;

  setStore: (data: GetStoreUniqueData) => void;
  clearStore: () => void;

  setAgreements: (data: GetAgreementsUniqueData[]) => void;
  clearAgreements: () => void;

  setReviews: (data: GetAgreementsReviewsData[]) => void;
  clearReviews: () => void;

  setRecommendedStores: (data: Store[]) => void;
  clearRecommendedStores: () => void;
}

export const useStoreDetailStore = create<StoreDetailState>((set) => ({
  store: null,
  agreements: null,
  reviews: null,
  recommendedStores: null,

  setStore: (data) => set({ store: data }),
  clearStore: () => set({ store: null }),

  setAgreements: (data) => set({ agreements: data }),
  clearAgreements: () => set({ agreements: null }),

  setReviews: (data) => set({ reviews: data }),
  clearReviews: () => set({ reviews: null }),

  setRecommendedStores: (data) => set({ recommendedStores: data }),
  clearRecommendedStores: () => set({ recommendedStores: null }),
}));

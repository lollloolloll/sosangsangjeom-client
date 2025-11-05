import { create } from "zustand";
import { GetGroupStoreUniqueData } from "../types";

interface GroupStoreDetailState {
  groupStore: GetGroupStoreUniqueData | null;
  setGroupStore: (groupStore: GetGroupStoreUniqueData) => void;
  clearGroupStore: () => void;
}

export const useGroupStoreDetailStore = create<GroupStoreDetailState>((set) => ({
  groupStore: null,
  setGroupStore: (groupStore) => set({ groupStore }),
  clearGroupStore: () => set({ groupStore: null }),
}));

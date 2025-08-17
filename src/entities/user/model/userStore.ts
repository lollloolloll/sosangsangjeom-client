import { create } from "zustand";
import { GetUserData, getUsersOwn } from "@/entities/user";
import { useAuthStore } from "@/entities/auth/model/authStore";

type UserState = {
  user: GetUserData | null;
  isLoading: boolean; // 인증 및 유저 정보 로딩 상태
  setUser: (user: GetUserData) => void;
  clearUser: () => void;
  setLoading: (loading: boolean) => void;
  fetchUser: () => Promise<GetUserData | null>;
};

export const useUserStore = create<UserState>((set) => ({
  user: null,
  isLoading: true, // 앱 첫 로딩 시에는 true로 시작하는 것이 핵심!
  setUser: (user) => set({ user, isLoading: false }),
  clearUser: () => set({ user: null, isLoading: false }),
  setLoading: (loading) => set({ isLoading: loading }),
  fetchUser: async () => {
    try {
      const accessToken = useAuthStore.getState().accessToken;
      if (!accessToken) {
        set({ user: null, isLoading: false });
        return null; // 실패 시 null 반환
      }
      const res = await getUsersOwn();
      set({ user: res.data, isLoading: false });
      return res.data; // ✨ 성공 시 user 데이터 반환
    } catch (error) {
      console.error("Failed to fetch user data:", error);
      set({ user: null, isLoading: false });
      return null; // 에러 발생 시 null 반환
    }
  },
}));

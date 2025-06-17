import { useAuthStore } from "@/entities/auth";
import axios from "axios";

const api = axios.create({
  headers: { "Content-Type": "application/json" },
  baseURL: process.env.NEXT_PUBLIC_API_ENDPOINT,
});

// 요청 인터셉터: Authorization 헤더에 accessToken 추가
api.interceptors.request.use(
  (config) => {
    const accessToken = useAuthStore.getState().accessToken;
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;

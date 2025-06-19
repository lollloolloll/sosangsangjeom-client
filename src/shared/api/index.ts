import {
  getRefreshToken,
  removeRefreshToken,
  useAuthStore,
} from "@/entities/auth";
import axios from "axios";

const api = axios.create({
  headers: { "Content-Type": "application/json" },
  baseURL: process.env.NEXT_PUBLIC_API_ENDPOINT,
});

// accessToken이 없을 경우 refreshToken으로 재발급
async function tryRefreshToken(): Promise<string | null> {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return null;

  try {
    // 임시 작성
    const res = await axios.post(
      `${process.env.NEXT_PUBLIC_API_ENDPOINT}/auth/refresh`,
      {},
      {
        headers: {
          Authorization: `Bearer ${refreshToken}`,
        },
      }
    );

    const { accessToken } = res.data;

    // accessToken 저장
    useAuthStore.getState().setAccessToken(accessToken);

    return accessToken;
  } catch (error) {
    console.error("토큰 갱신 실패:", error);
    removeRefreshToken();
    return null;
  }
}

// 요청 인터셉터
api.interceptors.request.use(
  async (config) => {
    let accessToken = useAuthStore.getState().accessToken;

    // accessToken이 없다면 refresh 시도
    if (!accessToken) {
      accessToken = await tryRefreshToken();
    }

    if (accessToken && config.headers) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);
export default api;

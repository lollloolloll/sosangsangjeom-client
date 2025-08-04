// import { useAuthStore } from "@/entities/auth";
import axios from "axios";

const api = axios.create({
  headers: { "Content-Type": "application/json" },
  baseURL: process.env.NEXT_PUBLIC_API_ENDPOINT,
});

// 개발용 임시
async function tryAccessToken(): Promise<string | null> {
  try {
    const res = await axios.post(
      `${process.env.NEXT_PUBLIC_API_ENDPOINT}/auth`,
      {
        oAuthId: "admin",
        password: "th1tkd2tkd3wja4",
      }
    );

    const { accessToken } = res.data.data;
    console.log("엑세스 토큰", accessToken);

    return accessToken;
  } catch (error) {
    console.error("토큰 갱신 실패:", error);
    return null;
  }
}

// 요청 인터셉터
api.interceptors.request.use(
  async (config) => {
    const accessToken = await tryAccessToken();

    if (accessToken && config.headers) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);
export default api;

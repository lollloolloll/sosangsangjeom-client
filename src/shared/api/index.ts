import { useAuthStore } from "@/entities/auth";
import axios, { InternalAxiosRequestConfig, AxiosHeaders } from "axios";
import toast from "react-hot-toast";

interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  requiresAuth?: boolean;
}

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_ENDPOINT,
});

api.interceptors.request.use(
  (config: CustomAxiosRequestConfig) => {
    const accessToken = useAuthStore.getState().accessToken;

    if (config.requiresAuth && !accessToken) {
      toast.error("로그인이 필요한 서비스예요. 로그인 후 다시 시도해 주세요.");

      const err = new Error("AUTH_REQUIRED") as Error & {
        __authRequired: boolean;
      };
      err.__authRequired = true;
      return Promise.reject(err);
    }

    if (accessToken) {
      // AxiosHeaders 인스턴스인 경우
      if (
        config.headers &&
        typeof (config.headers as AxiosHeaders).set === "function"
      ) {
        (config.headers as AxiosHeaders).set(
          "Authorization",
          `Bearer ${accessToken}`
        );
      } else {
        // 일반 객체인 경우
        if (config.headers) {
          (config.headers as Record<string, string>)[
            "Authorization"
          ] = `Bearer ${accessToken}`;
        } else {
          config.headers = new AxiosHeaders();
          (config.headers as AxiosHeaders).set(
            "Authorization",
            `Bearer ${accessToken}`
          );
        }
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;

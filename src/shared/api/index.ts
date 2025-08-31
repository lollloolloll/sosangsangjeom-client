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

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      useAuthStore.getState().clearAccessToken();
      toast.error("세션이 만료되었어요. 다시 로그인해 주세요.");

      setTimeout(() => {
        if (typeof window !== "undefined") {
          window.location.href = "/login";
        }
      }, 300); // 0.3초 지연

      return new Promise(() => {});
    }
    return Promise.reject(error);
  }
);

export default api;

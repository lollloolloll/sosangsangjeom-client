"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuthStore } from "@/entities/auth/model/authStore";
import { storeRefreshToken } from "@/entities/auth";
import { GetUserData, getUsersOwn, USER_ROLE } from "@/entities/user";
import api from "@/shared/api";

const detectProviderFromSession = (): "GOOGLE" | "NAVER" | "KAKAO" | null => {
  const provider = sessionStorage.getItem("provider");
  if (provider === "GOOGLE" || provider === "NAVER" || provider === "KAKAO") {
    return provider;
  }
  return null;
};

const CallbackPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const code = searchParams.get("code");
    const provider = detectProviderFromSession();

    if (!code || !provider) {
      console.error("code 또는 provider 누락");
      return;
    }

    const redirectUri = process.env.NEXT_PUBLIC_REDIRECT_URI;

    const login = async () => {
      try {
        const res = await api.post("/auth/oauth2/web", {
          code,
          redirectUri,
          type: provider,
        });

        const { accessToken, refreshToken } = res.data.data;

        // 토큰 저장
        const setAccessToken = useAuthStore.getState().setAccessToken;
        setAccessToken(accessToken);
        storeRefreshToken(refreshToken);

        // 사용자 정보 조회
        const userRes = await getUsersOwn();

        const user: GetUserData = userRes.data;

        if (user.role === USER_ROLE.SOCIAL_GUEST) {
          router.replace("/signup");
        } else {
          router.replace("/home");
        }
      } catch (e) {
        console.error("소셜 로그인 실패", e);
      }
    };

    login();
  }, [searchParams, router]);

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="w-10 h-10 border-4 border-gray-300 border-t-primary-500 rounded-full animate-spin" />
    </div>
  );
};

export default CallbackPage;

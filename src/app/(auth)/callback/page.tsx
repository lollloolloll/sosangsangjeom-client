"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import api from "@/app/api";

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
    const provider = detectProviderFromSession(); // 아래 설명

    if (!code || !provider) {
      console.error("code 또는 provider 누락");
      return;
    }

    const redirectUri = process.env.NEXT_PUBLIC_REDIRECT_URI;
    console.log("redirectUri 확인:", redirectUri);

    const login = async () => {
      try {
        const res = await api.post("/auth/oauth2/web", {
          code,
          redirectUri,
          type: provider,
        });

        const { accessToken, refreshToken } = res.data.data;

        console.log(accessToken, refreshToken);

        router.push("/home");
      } catch (e) {
        console.error("소셜 로그인 실패", e);
      }
    };

    login();
  }, [searchParams, router]);

  return <p className="text-center mt-40">로그인 처리 중입니다...</p>;
};

export default CallbackPage;

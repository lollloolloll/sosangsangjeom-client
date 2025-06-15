"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import NaverLoginButton from "@icons/loginButton_naver.svg";
import KakaoLoginButton from "@icons/loginButton_kakao.svg";
import GoogleLoginButton from "@icons/loginButton_google.svg";
import { getSocialAuthUrl } from "@/entities/auth";

const handleSocialLogin = (provider: "GOOGLE" | "KAKAO" | "NAVER") => {
  sessionStorage.setItem("provider", provider);
  const url = getSocialAuthUrl(provider);
  window.location.href = url;
};

export default function LoginPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-between h-screen px-4 pb-10 pt-40">
      <div className="flex flex-col items-center gap-2">
        <Image
          src="/icons/logo/logo_green.svg"
          width={120}
          height={120}
          alt="logo"
        />
        <p className="font-nps text-Chateau-Green-400 text-title-l font-bold text-center">
          소상상점
        </p>
        <p className="text-callout text-gray-700">
          소상상점에서 가볍게 협업을 시작해보세요
        </p>
      </div>

      <div className="flex flex-col items-center gap-8">
        {/* 임시로 이미지만 넣음 */}
        <div className="flex flex-col gap-2">
          <KakaoLoginButton onClick={() => handleSocialLogin("KAKAO")} />
          <NaverLoginButton onClick={() => handleSocialLogin("NAVER")} />
          <GoogleLoginButton onClick={() => handleSocialLogin("GOOGLE")} />
        </div>
        <p
          className="text-callout text-gray-500 underline underline-offset-4"
          onClick={() => router.push("/home")}
        >
          서비스 둘러보기
        </p>
      </div>
    </div>
  );
}

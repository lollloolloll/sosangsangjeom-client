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
    <div className="w-full h-safe-screen flex flex-col items-center justify-between px-4 py-10 gap-8">
      <div className="flex flex-col items-center gap-3 mt-[15vh]">
        <Image
          src="icons/logo/logo_green.svg"
          width={100}
          height={100}
          alt="logo"
          className="w-[80px] h-[80px] md:w-[100px] md:h-[100px]"
        />
        <p className="font-nps text-Chateau-Green-400 text-title-l font-bold text-center">
          소상상점
        </p>
        <p className="text-callout text-gray-700 text-center px-2">
          소상상점에서 가볍게 협업을 시작해보세요
        </p>
      </div>

      {/* 로그인 버튼 */}
      <div className="flex flex-col items-center gap-8 w-full max-w-sm">
        <div className="flex flex-col items-center gap-3 w-full">
          <KakaoLoginButton
            className="cursor-pointer"
            onClick={() => handleSocialLogin("KAKAO")}
          />
          <NaverLoginButton
            className="cursor-pointer"
            onClick={() => handleSocialLogin("NAVER")}
          />
          <GoogleLoginButton
            className="cursor-pointer"
            onClick={() => handleSocialLogin("GOOGLE")}
          />
        </div>
        <p
          className="text-callout text-gray-500 underline underline-offset-4 cursor-pointer"
          onClick={() => router.push("/home")}
        >
          서비스 둘러보기
        </p>
      </div>
    </div>
  );
}

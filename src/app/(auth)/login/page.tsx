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
    <div
      className={[
        // 기본값
        "w-full min-h-screen flex flex-col items-center px-4 gap-8",
        // 주소창/시스템 바 변동을 반영하는 동적 뷰포트 (지원 시 대체)
        "supports-[height:100dvh]:min-h-[100dvh]",
        "supports-[height:100svh]:min-h-[100svh]",
        // 내용이 살짝 넘칠 때 스크롤 허용 (특히 작은 기기)
        "overflow-y-auto",
        // 상하 여백: 상단은 적당히, 하단은 safe-area 고려
        "pt-10",
        "pb-6",
        // iOS/안드로이드 하단 제스처영역 + 여분 12px
        "pb-[calc(env(safe-area-inset-bottom,0px)+12px)]",
      ].join(" ")}
    >
      <div className="flex flex-col items-center gap-3 mt-8 md:mt-16">
        <Image
          src="/icons/logo/logo_green.svg"
          width={100}
          height={100}
          alt="logo"
          className="w-[72px] h-[72px] md:w-[100px] md:h-[100px]"
        />
        <p className="font-nps text-Chateau-Green-400 text-title-l font-bold text-center">
          소상상점
        </p>
        <p className="text-callout text-gray-700 text-center px-2">
          소상상점에서 가볍게 협업을 시작해보세요
        </p>
      </div>

      {/* 가운데 여백(유연) */}
      <div className="flex-1" />

      {/* 로그인 버튼 영역 — 화면 하단에 고정 배치처럼 보이도록 */}
      <div className="flex flex-col items-center gap-8 w-full max-w-sm mt-auto mb-2">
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

        <button
          type="button"
          className="text-callout text-gray-500 underline underline-offset-4"
          onClick={() => router.push("/home")}
        >
          서비스 둘러보기
        </button>
      </div>
    </div>
  );
}

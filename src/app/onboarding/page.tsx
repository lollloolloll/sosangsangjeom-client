"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BottomCTA, Button, mobileCtaPadding, useTouchSwipe } from "@/shared";
import CarouselDots from "@/shared/ui/CarouselDots";

import { getOnboardings, GetOnboardingsData } from "@/entities/auth";
import clsx from "clsx";

export default function OnBoardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [onboarding, setOnboarding] = useState<GetOnboardingsData[] | null>(
    null
  );

  useEffect(() => {
    const fetchOnboardings = async () => {
      const res = await getOnboardings({ page: 1, take: 10 });
      setOnboarding(res.data);
    };
    fetchOnboardings();
  }, []);

  // 온보딩 진입 기록
  const handleCompleteOnboarding = async (path: string) => {
    try {
      // 먼저 쿠키 설정 API를 호출합니다.
      await fetch("/api/onboarding", {
        method: "POST",
      });
      console.log("온보딩 완료 쿠키 저장 성공");
    } catch (err) {
      console.error("쿠키 저장 실패:", err);
      // 실패하더라도 일단 페이지는 이동시킬 수 있습니다.
    } finally {
      // 쿠키 설정 여부와 관계없이 페이지를 이동합니다.
      router.push(path);
    }
  };

  const goNext = () => {
    if (onboarding && step < onboarding.length - 1) {
      setStep((prev) => prev + 1);
    }
  };

  const goPrev = () => {
    if (step > 0) {
      setStep((prev) => prev - 1);
    }
  };

  // 모바일 터치 스와이프
  const swipeHandlers = useTouchSwipe(goNext, goPrev);

  if (onboarding == null || onboarding.length === 0) return;

  const currentOnboarding = onboarding[step];

  return (
    <div
      className={clsx(
        // 뷰포트 높이 보장 (주소창 변동 대응)
        "w-full flex flex-col",
        "min-h-screen",
        "supports-[height:100dvh]:min-h-[100dvh]",
        "supports-[height:100svh]:min-h-[100svh]",
        "bg-white"
      )}
    >
      {/* 본문: 스크롤 컨테이너 + 하단 CTA만큼 패딩 확보 */}
      <main
        {...swipeHandlers}
        className={clsx(
          "relative flex-1 min-h-0 overflow-y-auto px-4 pt-6 md:pt-8",
          mobileCtaPadding
        )}
      >
        {/* 좌/우 탭 영역: 본문 내부에서만 절대배치 → CTA와 겹치지 않음 */}
        <div className="absolute inset-x-0 top-0 bottom-0 z-10">
          <div
            className="absolute left-0 top-0 w-1/2 h-full cursor-pointer"
            onClick={goPrev}
            aria-hidden
          />
          <div
            className="absolute right-0 top-0 w-1/2 h-full cursor-pointer"
            onClick={goNext}
            aria-hidden
          />
        </div>

        <div className="relative z-20  mb-10">
          <CarouselDots total={onboarding.length} currentIndex={step} />
        </div>

        <div className="flex flex-col items-center gap-2 ">
          <p className="text-[#3CB371] text-title-l-2 font-bold text-center">
            {currentOnboarding.title}
          </p>
          <p className="text-[#6C6C6C] text-body text-center">
            {currentOnboarding.description.split("\n").map((line, idx) => (
              <span key={idx}>
                {line}
                <br />
              </span>
            ))}
          </p>
        </div>

        <div className="mt-14 md:mt-20 mb-6 flex justify-center">
          <Image
            src={`${currentOnboarding.iconUrl}original.png`}
            alt="Onboarding Icon"
            width={0}
            height={0}
            sizes="100vw"
            className="w-auto h-auto max-w-full"
            quality={100} // 품질을 100%로
            unoptimized // 최적화 비활성화
          />
        </div>
      </main>

      {/* 하단 CTA */}
      <BottomCTA desktopVariant="sticky" maxWidthClassName="max-w-screen-sm">
        <div className="w-full flex flex-col items-center gap-2 py-3">
          <div className="w-full flex gap-2">
            <Button
              variant="secondary"
              size="lg"
              isRounded
              className="w-1/2 border-gray-500 text-gray-700"
              onClick={() => handleCompleteOnboarding("/login")}
            >
              로그인하기
            </Button>
            <Button
              variant="primary"
              size="lg"
              isRounded
              className="w-1/2"
              onClick={() => handleCompleteOnboarding("/home")}
            >
              둘러보기
            </Button>
          </div>

          <p className="text-gray-500 text-subheadline text-center">
            소상상점의 모든 기능을 이용하려면, 먼저{" "}
            <span className="font-bold">회원가입을 해주세요.</span>
          </p>
        </div>
      </BottomCTA>
    </div>
  );
}

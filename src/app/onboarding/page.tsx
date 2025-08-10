"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, useTouchSwipe } from "@/shared";
import CarouselDots from "@/shared/ui/CarouselDots";

import { getOnboardings, GetOnboardingsData } from "@/entities/auth";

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
  useEffect(() => {
    fetch("/api/onboarding", {
      method: "POST",
    })
      .then(() => {
        console.log("쿠키 저장 완료");
      })
      .catch((err) => {
        console.error("쿠키 저장 실패:", err);
      });
  }, []);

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
      {...swipeHandlers}
      className="w-full flex flex-col items-center justify-between h-screen px-4 pt-6"
    >
      {/* 좌측 클릭 영역 */}
      <div
        className="absolute left-0 top-0 w-1/2 h-3/4 cursor-pointer z-10"
        onClick={goPrev}
      />

      {/* 우측 클릭 영역 */}
      <div
        className="absolute right-0 top-0 w-1/2 h-3/4 cursor-pointer z-10"
        onClick={goNext}
      />
      <CarouselDots total={onboarding.length} currentIndex={step} />

      <div className="flex flex-col items-center gap-2">
        <p className="text-gray-900 text-title-l-2 font-bold text-center">
          {currentOnboarding.title}
        </p>
        <p className="text-gray-700 text-body text-center">
          {currentOnboarding.description.split("\n").map((line, idx) => (
            <span key={idx}>
              {line}
              <br />
            </span>
          ))}
        </p>
      </div>

      <Image
        src={currentOnboarding.iconUrl}
        alt="Onboarding Icon"
        width={200}
        height={200}
      />

      <div className="w-full flex flex-col items-center gap-[0.625rem] py-3">
        <div className="w-full flex gap-2">
          <Button
            variant="secondary"
            size="lg"
            isRounded
            className="w-full border-gray-500 text-gray-700"
            onClick={() => router.push("/login")}
          >
            로그인하기
          </Button>
          <Button
            variant="primary"
            size="lg"
            isRounded
            className="w-full"
            onClick={() => router.push("/home")}
          >
            둘러보기
          </Button>
        </div>

        <p className="text-gray-500 text-subheadline">
          소상상점의 모든 기능을 이용하려면, 먼저{" "}
          <span className="font-bold">회원가입을 해주세요.</span>
        </p>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, useTouchSwipe } from "@/shared";
import CarouselDots from "@/shared/ui/CarouselDots";

import Step1Icon from "@icons/onboarding-1.svg";
import Step2Icon from "@icons/onboarding-2.svg";
import Step3Icon from "@icons/onboarding-3.svg";
import Step4Icon from "@icons/onboarding-4.svg";
import Step5Icon from "@icons/onboarding-5.svg";
import { getOnboardings, GetOnboardingsData } from "@/entities/auth";

const onboardingSteps = [
  {
    title: "혼자보단 함께! 소상상점에서",
    subtitle: "같은 지역 소상공인들끼리, 협업해 보세요.",
    icon: <Step1Icon />,
  },
  {
    title: "함께 제작",
    subtitle: "‘특별한 상품’ 혹은 ‘구성’을\n상점끼리 힘을 모아 만들어보세요.",
    icon: <Step2Icon />,
  },
  {
    title: "함께 할인",
    subtitle:
      "‘ㅇㅇ카페 방문 시 1,000원 할인!’ 등\n함께 할인하면 더 많은 손님이 찾아와요.",
    icon: <Step3Icon />,
  },
  {
    title: "공동 구매",
    subtitle:
      "‘원자재’나 ‘포장지’ 등 필요한 자재를\n함께 구매하면 더 싸게 살 수 있어요.",
    icon: <Step4Icon />,
  },
  {
    title: "빈 시간 공간 쉐어",
    subtitle: "‘전시, 클래스, 촬영’ 등\n사용하지 않는 공간을 쉐어해 보세요.",
    icon: <Step5Icon />,
  },
];

export default function OnBoardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [onboarding, setOnboarding] = useState<GetOnboardingsData[] | null>(
    null
  );

  const { title, subtitle, icon } = onboardingSteps[step];

  useEffect(() => {
    const fetch = async () => {
      const res = await getOnboardings({ page: 1, take: 10 });
      setOnboarding(res.data);
      console.log(res.data);
    };
    fetch();
  });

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
    if (step < onboardingSteps.length - 1) {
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

  if (onboarding == null) return;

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
      <CarouselDots total={onboardingSteps.length} currentIndex={step} />

      <div className="flex flex-col items-center gap-2">
        <p className="text-gray-900 text-title-l-2 font-bold text-center">
          {title}
        </p>
        <p className="text-gray-700 text-body text-center">
          {subtitle.split("\n").map((line, idx) => (
            <span key={idx}>
              {line}
              <br />
            </span>
          ))}
        </p>
      </div>

      {icon}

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

"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/shared";
import { signupStore } from "@/entities/auth";
import Complete from "@icons/signup_complete.svg";

export default function SignupCompletePage() {
  const router = useRouter();
  const userType = signupStore((state) => state.userType);

  return (
    <div className="w-full h-safe-screen flex flex-col !bg-white">
      <div className="flex-1 px-4 overflow-y-auto pb-[calc(env(safe-area-inset-bottom,0px)+92px)]">
        <div className="flex flex-col py-6 gap-1 text-gray-900 text-title-l font-bold">
          {userType === "consumer" ? <p>@@님!</p> : <p>사장님,</p>}
          <p>가입을 축하합니다!</p>
        </div>
        <div className="flex flex-col py-4 gap-1 text-gray-700 text-headline">
          <p>소상상점에서 패키지를 만들고</p>
          <p>이웃 상점과 협업해보세요!</p>
        </div>
        <div className="flex w-full justify-center mt-[12vh]">
          <Complete />
        </div>
      </div>

      <div className="sticky bottom-0 left-0 right-0 px-4 z-10 pt-2 pb-[calc(env(safe-area-inset-bottom,0px)+12px)]">
        <Button
          variant="primary"
          size="lg"
          isRounded
          onClick={() => router.push("/")}
        >
          시작하기
        </Button>
      </div>
    </div>
  );
}

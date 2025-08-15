"use client";

import Complete from "@icons/signup_complete.svg";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { signupStore } from "@/entities/auth";
import { BottomCTA, Button, mobileCtaPadding } from "@/shared";

export default function SignupCompletePage() {
  const router = useRouter();
  const userType = signupStore((state) => state.userType);

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-gray-100">
      <main
        className={clsx(
          "flex-1 min-h-0 overflow-y-auto px-4",
          mobileCtaPadding
        )}
      >
        <div className="flex flex-col py-6 gap-1 text-gray-900 text-title-l font-bold">
          {userType === "consumer" ? <p>@@님!</p> : <p>사장님,</p>}
          <p>가입을 축하합니다!</p>
        </div>
        <div className="flex flex-col py-4 gap-1 text-gray-700 text-headline">
          <p>소상상점에서 패키지를 만들고</p>
          <p>이웃 상점과 협업해보세요!</p>
        </div>
        <div className="flex justify-center">
          <Complete />
        </div>
      </main>

      <BottomCTA desktopVariant="sticky" maxWidthClassName="max-w-screen-sm">
        <Button
          variant="primary"
          size="lg"
          isRounded
          onClick={() => router.push("/")}
        >
          시작하기
        </Button>
      </BottomCTA>
    </div>
  );
}

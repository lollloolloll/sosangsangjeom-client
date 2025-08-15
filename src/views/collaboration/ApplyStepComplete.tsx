"use client";

import { useRouter } from "next/navigation";
import Complete from "@icons/collaboration_apply.svg";
import { Button } from "@/shared";

export default function ApplyStepComplete() {
  const router = useRouter();

  return (
    <div className="w-full h-safe-screen flex flex-col">
      {/* 스크롤 가능한 영역 */}
      <main className="flex-1 px-4 overflow-y-auto pb-[calc(env(safe-area-inset-bottom,0px)+92px)]">
        <Complete />
      </main>
      {/* 하단 고정 버튼 */}
      <div className="sticky bottom-0 left-0 right-0 z-10 pt-2 pb-[calc(env(safe-area-inset-bottom,0px)+12px)] ">
        {/* <div className="flex flex-col gap-2"> */}
        {/* <Button
            variant="primary"
            size="lg"
            className="w-full"
            onClick={() => router.push("/home")}
          >
            빠른 소상팩 수락을 위해 채팅하기
          </Button> */}
        <Button
          variant="secondary"
          size="lg"
          className="w-full"
          onClick={() => router.push("/collaborations")}
        >
          소상팩 목록으로 가기
        </Button>
        {/* </div> */}
      </div>
    </div>
  );
}

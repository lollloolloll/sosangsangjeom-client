"use client";

import { useRouter } from "next/navigation";
import Complete from "@icons/collaboration_apply.svg";
import { Button } from "@/shared";

export default function ApplyStepComplete() {
  const router = useRouter();

  return (
    <div className="h-screen overflow-hidden relative">
      {/* 스크롤 가능한 영역 */}
      <div className="overflow-y-auto scrollbar-hidden h-full flex justify-center">
        <Complete />
      </div>
      {/* 하단 고정 버튼 */}
      <div className="fixed w-full bottom-0 left-0 px-4 py-2 z-10 bg-gray-100">
        <div className="flex flex-col gap-2">
          <Button
            variant="primary"
            size="lg"
            className="w-full"
            onClick={() => router.push("/home")}
          >
            빠른 소상팩 수락을 위해 채팅하기
          </Button>
          <Button
            variant="secondary"
            size="lg"
            className="w-full"
            onClick={() => router.push("/collaborations")}
          >
            소상팩 목록으로 가기
          </Button>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useRouter } from "next/navigation";
import Complete from "@icons/collaboration_apply.svg";
import { BottomCTA, Button } from "@/shared";

export default function ApplyStepComplete() {
  const router = useRouter();

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-gray-100">
      {/* 스크롤 가능한 영역 */}
      <main className="overflow-y-auto scrollbar-hidden h-full pb-44">
        <Complete />
      </main>
      {/* <div className="flex flex-col gap-2"> */}
      {/* <Button
            variant="primary"
            size="lg"
            className="w-full"
            onClick={() => router.push("/home")}
          >
            빠른 소상팩 수락을 위해 채팅하기
          </Button> */}
      <BottomCTA desktopVariant="sticky" maxWidthClassName="max-w-screen-sm">
        <Button
          variant="secondary"
          size="lg"
          className="w-full"
          onClick={() => router.push("/collaborations")}
        >
          소상팩 목록으로 가기
        </Button>
      </BottomCTA>
    </div>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { createCollaborationStore } from "@/entities/collaboration";
import { Button } from "@/shared";

export default function ApplyStepComplete() {
  const router = useRouter();
  const updateField = createCollaborationStore((s) => s.updateField);

  return (
    <div className="h-screen overflow-hidden relative">
      {/* 스크롤 가능한 영역 */}
      <div className="overflow-y-auto scrollbar-hidden h-full pb-44"></div>
      {/* 하단 고정 버튼 */}
      <div className="fixed w-full bottom-0 left-0 px-4 py-2 z-10 bg-gray-100">
        <div className="flex flex-col gap-2">
          <Button
            variant="primary"
            size="lg"
            className="w-full"
            onClick={() => router.push("/home")}
          >
            빠른 협업 수락을 위해 채팅하기
          </Button>
          <Button
            variant="secondary"
            size="lg"
            className="w-full"
            onClick={() => router.push("/collaborations")}
          >
            협업 목록으로 가기
          </Button>
        </div>
      </div>
    </div>
  );
}

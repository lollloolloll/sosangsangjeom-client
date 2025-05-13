"use client";

import { useRouter } from "next/navigation";
import {
  CollaborationNoticeItem,
  createCollaborationStore,
} from "@/entities/collaboration";
import { Button } from "@/shared";

export default function StepAgreeTerms() {
  const router = useRouter();
  const isNextDisabled = createCollaborationStore((s) => s.isNextDisabled);
  const updateField = createCollaborationStore((s) => s.updateField);
  const terms = createCollaborationStore((s) => s.terms);

  const handleCheckButtonClick = () => {
    updateField("terms", !terms);
    updateField("isNextDisabled", terms);
  };

  return (
    <div>
      <div className="flex flex-col gap-8 pt-5 pb-9">
        <CollaborationNoticeItem
          number={1}
          message="협업 시작 전 팀원들과 충분한 소통을 하고 역할을 명확히 분담하세요."
        />
        <CollaborationNoticeItem
          number={2}
          message="일정과 마감기한을 준수하고, 변경사항이 있을 경우 즉시 공유하세요."
        />
        <CollaborationNoticeItem
          number={3}
          message="팀 프로젝트의 목표와 방향성을 모든 팀원이 이해하고 있어야합니다."
        />
      </div>
      <Button
        variant="check"
        onClick={() => handleCheckButtonClick()}
        isChecked={terms}
      >
        가이드라인을 이해하고, 이행하겠습니다.
      </Button>

      {/* 하단 고정 버튼 */}
      <div className="fixed w-full bottom-0 left-0 px-4 py-2 z-10">
        <Button
          variant="primary"
          size="lg"
          isRounded
          className="w-full"
          onClick={() => router.push("/collaborations")}
          isDisabled={isNextDisabled}
        >
          업로드
        </Button>
      </div>
    </div>
  );
}

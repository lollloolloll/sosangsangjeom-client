import {
  CollaborationNoticeItem,
  applyCollaborationStore,
} from "@/entities/collaboration";
import { Button } from "@/shared";

export default function ApplyStepAgreeTerms() {
  const isNextDisabled = applyCollaborationStore((s) => s.isNextDisabled);
  const updateField = applyCollaborationStore((s) => s.updateField);
  const nextStep = applyCollaborationStore((s) => s.nextStep);

  const terms = applyCollaborationStore((s) => s.terms);

  const handleCheckButtonClick = () => {
    updateField("terms", !terms);
    updateField("isNextDisabled", terms);
  };

  return (
    <div className="w-full h-safe-screen flex flex-col">
      {/* 스크롤 가능한 영역 */}
      <main className="flex-1 px-4 overflow-y-auto pb-[calc(env(safe-area-inset-bottom,0px)+92px)]">
        <div className="flex flex-col gap-8 pt-5 pb-9">
          <CollaborationNoticeItem
            number={1}
            message="참여가 어려우신 경우에는, 가능한 한 빨리 주최자에게 미리 알려주세요."
          />
          <CollaborationNoticeItem
            number={2}
            message="일정은 신중하게 정해주시고, 부득이한 변경이나 취소가 있을 경우 꼭 사전에 말씀해 주세요."
          />
          <CollaborationNoticeItem
            number={3}
            message="내 가게를 알릴 수 있는 소중한 기회이니, 끝까지 책임감 있게 참여해 주세요."
          />
        </div>
        <Button
          variant="check"
          onClick={() => handleCheckButtonClick()}
          isChecked={terms}
        >
          소상팩 규칙을 잘 지키겠습니다.
        </Button>
      </main>

      {/* 하단 고정 버튼 */}
      <div className="sticky bottom-0 left-0 right-0 z-10 pt-2 pb-[calc(env(safe-area-inset-bottom,0px)+12px)] ">
        <Button
          variant="primary"
          size="lg"
          isRounded
          className="w-full"
          onClick={nextStep}
          isDisabled={isNextDisabled}
        >
          다음
        </Button>
      </div>
    </div>
  );
}

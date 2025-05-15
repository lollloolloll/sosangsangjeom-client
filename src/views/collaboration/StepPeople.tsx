import {
  CollaborationParticipantCard,
  createCollaborationStore,
} from "@/entities/collaboration";
import { Button } from "@/shared";

export default function StepPeople() {
  const nextStep = createCollaborationStore((s) => s.nextStep);
  const isNextDisabled = createCollaborationStore((s) => s.isNextDisabled);
  const updateField = createCollaborationStore((s) => s.updateField);
  const participantCount = createCollaborationStore((s) => s.participantCount);
  const increaseParticipant = createCollaborationStore(
    (s) => s.increaseParticipant
  );
  const decreaseParticipant = createCollaborationStore(
    (s) => s.decreaseParticipant
  );

  const handleItemClick = (count: number | null) => {
    updateField("participantCount", count);
    updateField("isNextDisabled", false);
  };

  return (
    <div className="h-screen overflow-hidden relative">
      {/* 스크롤 가능한 영역 */}
      <div className="overflow-y-auto scrollbar-hidden h-full pb-44">
        <div className="flex flex-col gap-2 py-3">
          <CollaborationParticipantCard
            title="1:1 협업"
            description="두명이서 함께하는 협업이에요. 서로의 경험을 나누고 협력하여 진행할 수 있어요."
            thumbnailUrl="https://placehold.co/600x400/png"
            isSelected={participantCount === 2}
            onClick={() => handleItemClick(2)}
          />
          <CollaborationParticipantCard
            title="그룹 협업"
            description="여러 명이 함께 참여하는 협업이에요. 다양한 의견을 나누고 서로 배우며 즐길 수 있어요."
            thumbnailUrl="https://placehold.co/600x400/png"
            isSelected={(participantCount ?? 0) > 2}
            isCount
            count={(participantCount ?? 0) < 3 ? 3 : participantCount}
            max={5}
            onDecrease={() => decreaseParticipant()}
            onIncrease={() => increaseParticipant()}
            onClick={() =>
              handleItemClick(
                (participantCount ?? 0) < 3 ? 3 : participantCount
              )
            }
          />
        </div>

        <p className="py-4 text-callout text-center text-gray-500">
          혼자서도, 여럿이서도 즐길 수 있어요!
        </p>
      </div>

      {/* 하단 고정 버튼 */}
      <div className="fixed w-full bottom-0 left-0 px-4 py-2 z-10 bg-gray-100">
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

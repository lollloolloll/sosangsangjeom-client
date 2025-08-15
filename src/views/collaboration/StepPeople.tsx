import {
  CollaborationParticipantCard,
  createCollaborationStore,
} from "@/entities/collaboration";
import { BottomCTA, Button } from "@/shared";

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

  const handleItemClick = (count: number) => {
    updateField("participantCount", count);
    updateField("isNextDisabled", false);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col">
      {/* 스크롤 가능한 영역 */}
      <div className="overflow-y-auto scrollbar-hidden h-full pb-44">
        <div className="flex flex-col gap-2 py-3">
          <CollaborationParticipantCard
            title="1:1 소상팩"
            description="두명이서 함께하는 소상팩이에요. 서로의 경험을 나누고 협력하여 진행할 수 있어요."
            isSelected={participantCount === 2}
            onClick={() => handleItemClick(2)}
          />
          <CollaborationParticipantCard
            title="그룹 소상팩"
            description="여러 명이 함께 참여하는 소상팩이에요. 다양한 의견을 나누고 서로 배우며 즐길 수 있어요."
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
      <BottomCTA desktopVariant="sticky" maxWidthClassName="max-w-screen-sm">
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
      </BottomCTA>
    </div>
  );
}

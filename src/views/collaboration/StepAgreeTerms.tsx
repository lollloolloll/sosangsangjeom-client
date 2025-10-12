"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  AGREEMENTS_PARTICIPANT_TYPE,
  CollaborationNoticeItem,
  createCollaborationStore,
  postAgreements,
  PostAgreementsRequest,
} from "@/entities/collaboration";
import { BottomCTA, Button } from "@/shared";
import { useUserStore } from "@/entities/user";

export default function StepAgreeTerms() {
  const router = useRouter();
  const isNextDisabled = createCollaborationStore((s) => s.isNextDisabled);
  const updateField = createCollaborationStore((s) => s.updateField);
  const terms = createCollaborationStore((s) => s.terms);
  const method = createCollaborationStore((s) => s.method);
  const detailCategory = createCollaborationStore((s) => s.detailCategory);
  const participantCount = createCollaborationStore((s) => s.participantCount);
  const title = createCollaborationStore((s) => s.title);
  // const goals = createCollaborationStore((s) => s.goals);
  const description = createCollaborationStore((s) => s.description);
  const startDate = createCollaborationStore((s) => s.startDate);
  const endDate = createCollaborationStore((s) => s.endDate);
  const imageUrl = createCollaborationStore((s) => s.imageUrl);
  const user = useUserStore((s) => s.user); // Get user data from user store

  const handleCheckButtonClick = () => {
    updateField("terms", !terms);
    updateField("isNextDisabled", terms);
  };

  // 소상팩 생성 버튼 클릭 핸들러
  const handleSubmit = async () => {
    const payload: PostAgreementsRequest = {
      agreementsTypeId: method,
      agreementsParticipantType:
        participantCount ?? 0 >= 3
          ? AGREEMENTS_PARTICIPANT_TYPE.GROUP
          : AGREEMENTS_PARTICIPANT_TYPE.PERSONAL,
      participantCount: participantCount ?? 0,
      title: title,
      contentHtml: description,
      description: description,
      startDate: startDate ? startDate.toISOString() : "",
      endDate: endDate ? endDate.toISOString() : "",
      images: imageUrl,
      isAgreedService: true,
      infoAgreementsCategoryId: detailCategory ?? null,
      requestStoreId: user?.store?.[0]?.id ?? null, // Use user's store[0].id if available
    };

    try {
      await postAgreements(payload);
      console.log(payload);
      toast.success("소상팩이 성공적으로 생성되었어요!");
      createCollaborationStore.getState().reset(); // Assuming a reset function exists
      router.push("/collaborations");
    } catch (err) {
      console.error("소상팩 생성 실패", err);
      toast.error("소상팩 생성에 실패했어요. 다시 시도해 주세요.");
    }
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col">
      <div className="flex flex-col overflow-y-auto scrollbar-hidden h-full pb-44 gap-8">
        <CollaborationNoticeItem
          number={1}
          message="소상팩 시작 전 팀원들과 충분한 소통을 하고 역할을 명확히 분담하세요."
        />
        <CollaborationNoticeItem
          number={2}
          message="일정과 마감기한을 준수하고, 변경사항이 있을 경우 즉시 공유하세요."
        />
        <CollaborationNoticeItem
          number={3}
          message="팀 프로젝트의 목표와 방향성을 모든 팀원이 이해하고 있어야합니다."
        />
        <CollaborationNoticeItem
          number={4}
          message="관리자 승인 후에 글이 올라오는 것을 확인해주세요."
        />

        <Button
          variant="check"
          onClick={() => handleCheckButtonClick()}
          isChecked={terms}
        >
          가이드라인을 이해하고, 이행하겠습니다.
        </Button>
      </div>

      {/* 하단 고정 버튼 */}
      <BottomCTA desktopVariant="sticky" maxWidthClassName="max-w-screen-sm">
        <Button
          variant="primary"
          size="lg"
          isRounded
          className="w-full"
          onClick={handleSubmit}
          isDisabled={isNextDisabled}
        >
          업로드
        </Button>
      </BottomCTA>
    </div>
  );
}

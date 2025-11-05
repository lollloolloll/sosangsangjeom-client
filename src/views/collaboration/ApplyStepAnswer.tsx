"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  applyCollaborationStore,
  GetAgreementsUniqueData,
  getAgreementUniqueRequests,
  postAgreementsParticipants,
  PostAgreementsParticipantsRequest,
} from "@/entities/collaboration";
import {
  Avatar,
  BottomCTA,
  Button,
  getShortAddress,
  TextAreaField,
} from "@/shared";

export default function ApplyStepAnswer() {
  const { collaborationId } = useParams() as { collaborationId: string };

  const nextStep = applyCollaborationStore((s) => s.nextStep);
  const isNextDisabled = applyCollaborationStore((s) => s.isNextDisabled);
  const updateField = applyCollaborationStore((s) => s.updateField);

  const [answerValue, setAnswerValue] = useState("");
  const [agreement, setAgreement] = useState<GetAgreementsUniqueData | null>(
    null
  );

  useEffect(() => {
    const fetchAgreement = async () => {
      const res = await getAgreementUniqueRequests({
        id: Number(collaborationId),
      });

      setAgreement(res.data);
    };
    fetchAgreement();
  }, [collaborationId]);

  useEffect(() => {
    const isEmpty = answerValue.trim() === "";
    updateField("isNextDisabled", isEmpty);
  }, [answerValue, updateField]);

  // 다음 버튼 클릭 핸들러
  const handleSubmit = async () => {
    const payload: PostAgreementsParticipantsRequest = {
      agreementsId: Number(collaborationId),
      questionAnswerValue: answerValue,
    };

    try {
      await postAgreementsParticipants(payload);
      console.log(payload);
      updateField("answer", answerValue);
      nextStep();
    } catch (err) {
      console.error("소상팩 생성 실패", err);
    }
  };

  if (agreement == null) return;

  const shortAddress = getShortAddress(agreement.requestStore.address);

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-gray-100">
      {/* 스크롤 가능한 영역 */}
      <main className="overflow-y-auto scrollbar-hidden h-full pb-44">
        {/* 주최자 정보 & 질문 */}
        <div className="flex flex-col gap-3 px-4 py-5 bg-gray-200 rounded-lg mb-6">
          <div className="flex items-center gap-3">
            <Avatar type="user" size="md" />
            <div className="flex flex-col gap-[0.125rem]">
              <p className="text-body font-bold text-gray-700">
                {agreement.requestStore.name}
              </p>
              <p className="text-callout text-gray-600">
                <span>{shortAddress}</span>{" "}
                <span>{agreement.requestStore.name}</span>
              </p>
            </div>
          </div>
          <p className="text-body text-gray-900">
            안녕하세요, 간단한 상점 소개와 협업에 참여하게 된 이유를 알려주세요!
          </p>
        </div>

        <TextAreaField
          label="나의 답변"
          value={answerValue}
          placeholder="내용을 입력하세요."
          onChange={(value) => setAnswerValue(value)}
        />
      </main>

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
          다음
        </Button>
      </BottomCTA>
    </div>
  );
}

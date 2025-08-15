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
import { Avatar, Button, getShortAddress, TextAreaField } from "@/shared";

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
  }, []);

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
    <div className="h-screen overflow-hidden relative">
      {/* 스크롤 가능한 영역 */}
      <div className="flex flex-col gap-8 overflow-y-auto scrollbar-hidden h-full pt-3 pb-64">
        {/* 주최자 정보 & 질문 */}
        <div className="flex flex-col gap-3 px-4 py-5 bg-gray-200 rounded-lg">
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
          <p className="text-body text-gray-900">질문</p>
        </div>

        <TextAreaField
          label="나의 답변"
          value={answerValue}
          placeholder="내용을 입력하세요."
          onChange={(value) => setAnswerValue(value)}
        />
      </div>

      {/* 하단 고정 버튼 */}
      <div className="fixed w-full bottom-0 left-0 px-4 py-2 z-10 bg-gray-100">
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
      </div>
    </div>
  );
}

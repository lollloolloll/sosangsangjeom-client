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
    <div className="w-full h-safe-screen flex flex-col">
      {/* 스크롤 가능한 영역 */}
      <main className="flex-1 px-4 overflow-y-auto pb-[calc(env(safe-area-inset-bottom,0px)+92px)]">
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
      <div className="sticky bottom-0 left-0 right-0 z-10 pt-2 pb-[calc(env(safe-area-inset-bottom,0px)+12px)] ">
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

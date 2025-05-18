"use client";

import { useEffect, useState } from "react";
import { applyCollaborationStore } from "@/entities/collaboration";
import { Avatar, Button, TextAreaField } from "@/shared";

export default function ApplyStepAnswer() {
  const nextStep = applyCollaborationStore((s) => s.nextStep);
  const isNextDisabled = applyCollaborationStore((s) => s.isNextDisabled);
  const updateField = applyCollaborationStore((s) => s.updateField);

  const [answerValue, setAnswerValue] = useState("");

  useEffect(() => {
    const isEmpty = answerValue.trim() === "";
    updateField("isNextDisabled", isEmpty);
  }, [answerValue, updateField]);

  const handleButtonClick = () => {
    updateField("answer", answerValue);
    nextStep();
  };

  return (
    <div className="h-screen overflow-hidden relative">
      {/* 스크롤 가능한 영역 */}
      <div className="flex flex-col gap-8 overflow-y-auto scrollbar-hidden h-full pt-3 pb-64">
        {/* 주최자 정보 & 질문 */}
        <div className="flex flex-col gap-3 px-4 py-5 bg-gray-200 rounded-lg">
          <div className="flex items-center gap-3">
            <Avatar type="user" size="md" />
            <div className="flex flex-col gap-[0.125rem]">
              <p className="text-body font-bold text-gray-700">김서연</p>
              <p className="text-callout text-gray-600">
                <span>도봉구</span>
                <span>케이크바이케이크</span>
              </p>
            </div>
          </div>
          <p className="text-body text-gray-900">
            안녕하세요, 도봉구에서 작은 케이크 가게를 운영해요. 간단한 가게
            소개와 협업에 참여하게 된 이유를 간단히 알려주세요!
          </p>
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
          onClick={handleButtonClick}
          isDisabled={isNextDisabled}
        >
          다음
        </Button>
      </div>
    </div>
  );
}

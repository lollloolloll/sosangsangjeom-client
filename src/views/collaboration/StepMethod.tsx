import {
  CollaborationMethodItem,
  createCollaborationStore,
} from "@/entities/collaboration";
import { IMethodMenu } from "@/entities/collaboration/ui/new/CollaborationMethodItem";
import { Button } from "@/shared";
import { useState } from "react";

export default function StepMethod() {
  const [selectedOption, setSelectedOption] = useState("");

  const nextStep = createCollaborationStore((s) => s.nextStep);
  const isNextDisabled = createCollaborationStore((s) => s.isNextDisabled);
  const updateField = createCollaborationStore((s) => s.updateField);
  const method = createCollaborationStore((s) => s.method);

  const methodList: IMethodMenu[] = [
    { label: "함께 제작" },
    { label: "함께 할인" },
    { label: "공동 구매" },
    { label: "공간 공유" },
  ];

  const handleMethodItemClick = (index: number) => {
    const selectedLabel = methodList[index].label;

    if (selectedLabel !== "함께 제작") {
      setSelectedOption(""); // 하위 옵션 초기화
    }

    updateField("method", index);
    updateField("isNextDisabled", false);
  };

  return (
    <div className="h-screen overflow-hidden relative">
      {/* 스크롤 가능한 영역 */}
      <div className="overflow-y-auto scrollbar-hidden h-full pb-44">
        <div className="flex flex-col gap-2 py-3">
          {methodList.map((item, index) => (
            <CollaborationMethodItem
              key={item.label}
              method={item}
              isSelected={method === index}
              onClick={() => handleMethodItemClick(index)}
              selectedDetailOption={
                item.label === "함께 제작" ? selectedOption : undefined
              }
              onSelectDetailOption={
                item.label === "함께 제작"
                  ? (option) => {
                      setSelectedOption(option);
                      updateField("method", index);
                      updateField("isNextDisabled", false);
                    }
                  : undefined
              }
            />
          ))}
        </div>

        <p className="py-4 text-callout text-center text-gray-500">
          협업 방식은 언제든 수정이 가능하니, 편하게 시작해보세요.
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

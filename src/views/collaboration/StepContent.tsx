import { useEffect, useState } from "react";
import ImageUploader from "@/widgets/ImageUploader/ui/ImageUploader";
import {
  createCollaborationStore,
  getInfoAgreementsGoalRequests,
} from "@/entities/collaboration";
import {
  BottomCTA,
  Button,
  DateInputField,
  DateRangePicker,
  InputField,
  SelectBox,
  TextAreaField,
} from "@/shared";

export default function StepContent() {
  const nextStep = createCollaborationStore((s) => s.nextStep);
  const isNextDisabled = createCollaborationStore((s) => s.isNextDisabled);
  const title = createCollaborationStore((s) => s.title);
  const goals = createCollaborationStore((s) => s.goals);
  const description = createCollaborationStore((s) => s.description);
  const startDate = createCollaborationStore((s) => s.startDate);
  const endDate = createCollaborationStore((s) => s.endDate);
  const imageUrl = createCollaborationStore((s) => s.imageUrl); // Uncommented
  const updateField = createCollaborationStore((s) => s.updateField);

  const [pickerOpen, setPickerOpen] = useState(false);
  const [goalOptions, setGoalOptions] = useState<string[]>([]);

  useEffect(() => {
    const fetchGoals = async () => {
      try {
        const response = await getInfoAgreementsGoalRequests();
        setGoalOptions(response.data.map((goal) => goal.value));
      } catch (error) {
        console.error("협업 목적 불러오기 실패:", error);
      }
    };

    fetchGoals();
  }, []);

  useEffect(() => {
    const allFilled =
      title.trim() !== "" &&
      goals.length > 0 &&
      description.trim() !== "" &&
      startDate !== undefined &&
      endDate !== undefined &&
      imageUrl.length > 0; // Add image check

    updateField("isNextDisabled", !allFilled);
  }, [
    title,
    description,
    startDate,
    endDate,
    updateField,
    goals.length,
    imageUrl.length,
  ]);

  return (
    <div className="flex-1 min-h-0 flex flex-col">
      {/* 스크롤 가능한 영역 */}
      <div className="flex flex-col overflow-y-auto scrollbar-hidden h-full pb-44 gap-5 pt-3">
        <InputField
          label="제목"
          value={title}
          placeholder="소상팩 제목"
          type="text"
          onChange={(value) => updateField("title", value)}
        />
        <div className="flex flex-col gap-2">
          <label className="text-body text-gray-500">소상팩 목적</label>
          <SelectBox
            options={goalOptions}
            selectedOptions={goals}
            placeholder="혜택을 선택해주세요."
            onChange={(selected) => updateField("goals", selected)}
          />
        </div>

        <TextAreaField
          label="상세 내용"
          value={description}
          placeholder="내용을 입력하세요"
          onChange={(value) => updateField("description", value)}
        />

        <div className="w-full relative flex flex-col gap-5">
          <DateInputField
            type="start"
            label="시작일"
            placeholder="시작일 선택"
            value={{ from: startDate, to: endDate }}
            onOpen={() => setPickerOpen(true)}
          />
          <DateInputField
            type="end"
            label="종료일"
            placeholder="종료일 선택"
            value={{ from: startDate, to: endDate }}
            onOpen={() => setPickerOpen(true)}
          />

          {pickerOpen && (
            <div className="absolute bottom-56 left-0 z-50">
              <DateRangePicker
                value={{
                  from: startDate ? new Date(startDate) : undefined,
                  to: endDate ? new Date(endDate) : undefined,
                }}
                onChange={(range) => {
                  if (range.from) {
                    updateField("startDate", range.from);
                  }
                  if (!range.to) {
                    updateField("endDate", undefined);
                  } else {
                    updateField("endDate", range.to);
                  }
                }}
                onCancel={() => {
                  setPickerOpen(false);
                }}
              />
            </div>
          )}
        </div>
        <div>
          <p className="text-body text-gray-500 mb-2">썸네일</p>
          <ImageUploader />
        </div>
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
          작성 완료
        </Button>
      </BottomCTA>
    </div>
  );
}

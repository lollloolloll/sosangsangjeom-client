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
  InputField,
  SelectBox,
  TextAreaField,
  SingleDatePicker,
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

  const [startPickerOpen, setStartPickerOpen] = useState(false);
  const [endPickerOpen, setEndPickerOpen] = useState(false);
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
            value={
              startDate
                ? { from: startDate, to: startDate }
                : { from: undefined, to: undefined }
            }
            onOpen={() => setStartPickerOpen(true)}
          />
          {startPickerOpen && (
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50">
              <SingleDatePicker
                value={startDate ? new Date(startDate) : undefined}
                onChange={(date) => {
                  updateField("startDate", date);
                  setStartPickerOpen(false);
                }}
                onCancel={() => setStartPickerOpen(false)}
              />
            </div>
          )}
          <DateInputField
            type="end"
            label="종료일"
            placeholder="종료일 선택"
            value={
              endDate
                ? { from: endDate, to: endDate }
                : { from: undefined, to: undefined }
            }
            onOpen={() => setEndPickerOpen(true)}
          />
          {endPickerOpen && (
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50">
              <SingleDatePicker
                value={endDate ? new Date(endDate) : undefined}
                onChange={(date) => {
                  updateField("endDate", date);
                  setEndPickerOpen(false);
                }}
                onCancel={() => setEndPickerOpen(false)}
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

import { Button, InputField, SelectBox, TextAreaField } from "@/shared";

export default function EssentialInfoTab() {
  return (
    <div className="h-screen overflow-hidden relative px-4">
      {/* 스크롤 가능한 영역 */}
      <div className="flex flex-col overflow-y-auto scrollbar-hidden h-full gap-5 pt-3">
        <InputField
          label="상점명"
          value=""
          placeholder="상점명"
          type="text"
          onChange={() => {}}
        />
        <div className="flex flex-col gap-2">
          <label className="text-body text-gray-500">업종</label>
          <SelectBox
            options={["옵션1", "옵션2"]}
            selectedOptions={["옵션1"]}
            placeholder="혜택을 선택해주세요."
            onChange={() => {}}
          />
        </div>
        <InputField
          label="전화번호"
          value=""
          placeholder="전화번호"
          type="phone"
          onChange={() => {}}
        />
        <TextAreaField
          label="상점 설명"
          value={""}
          maxLength={60}
          placeholder="60자 이내의 내용을 입력하세요"
          onChange={() => {}}
        />
      </div>

      {/* 하단 고정 버튼 */}
      <div
        className="fixed bottom-0 left-0 right-0 z-50 flex justify-center"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="w-full max-w-none md:max-w-[420px] px-4 py-2 bg-gray-100">
          <Button
            variant="primary"
            size="lg"
            isRounded
            className="w-full"
            onClick={() => {}}
          >
            수정 완료
          </Button>
        </div>
      </div>
    </div>
  );
}

export type FieldKey = "name" | "phone" | "code";

export interface StepField {
  key: FieldKey;
  title: string;
  label: string;
  placeholder: string;
  buttonText: string;
  type: string;
}

// 입력 필드 단계
export const stepFields: StepField[] = [
  {
    key: "name",
    title: "이름을 입력해주세요.",
    label: "이름",
    placeholder: "이름",
    buttonText: "다음",
    type: "text",
  },
  {
    key: "phone",
    title: "휴대폰 번호를 입력해주세요.",
    label: "휴대폰 번호",
    placeholder: "휴대폰 번호",
    buttonText: "인증하기",
    type: "tel",
  },
  {
    key: "code",
    title: "인증번호를 입력해주세요.",
    label: "인증번호",
    placeholder: "6자리 숫자",
    buttonText: "확인",
    type: "number",
  },
];

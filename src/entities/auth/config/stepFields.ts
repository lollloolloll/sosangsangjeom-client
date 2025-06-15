export type OwnerFieldKey = "name" | "phone";

export interface StepOwnerField {
  key: OwnerFieldKey;
  title: string;
  label: string;
  placeholder: string;
  buttonText: string;
  type: string;
}

// 회원 정보 입력 필드 단계
export const stepOwnerFields: StepOwnerField[] = [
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
    buttonText: "작성 완료",
    type: "tel",
  },
  // {
  //   key: "code",
  //   title: "인증번호를 입력해주세요.",
  //   label: "인증번호",
  //   placeholder: "6자리 숫자",
  //   buttonText: "확인",
  //   type: "number",
  // },
];

export type StoreFieldKey = "storeName" | "address" | "detailAddress";

export interface StepStoreField {
  key: StoreFieldKey;
  title: string;
  label: string;
  placeholder: string;
  buttonText: string;
  type: string;
}

// 가게 정보 입력 필드 단계
export const stepStoreFields: StepStoreField[] = [
  {
    key: "storeName",
    title: "상점 이름을 입력해주세요.",
    label: "상점명",
    placeholder: "상점명",
    buttonText: "다음",
    type: "text",
  },
  {
    key: "address",
    title: "주소를 입력해주세요.",
    label: "주소",
    placeholder: "주소",
    buttonText: "완료",
    type: "text",
  },
  {
    key: "detailAddress",
    title: "상세 주소를 입력해주세요.",
    label: "상세 주소",
    placeholder: "상세 주소",
    buttonText: "확인",
    type: "text",
  },
];

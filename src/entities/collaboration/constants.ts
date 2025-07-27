import { AGREEMENTS_PROGRESS_STATE } from "./types";

export const AGREEMENTS_PROGRESS_STATE_META: Record<
  AGREEMENTS_PROGRESS_STATE,
  { label: string; color: "green" | "gray" | "red" }
> = {
  PENDING: { label: "대기", color: "gray" },
  RECRUITING: { label: "모집중", color: "green" },
  STARTING: { label: "모집완료", color: "gray" },
  COMPLETED: { label: "종료", color: "gray" },
  REOPENED: { label: "재오픈", color: "gray" },
};

export const AGREEMENT_CATEGORIES_META: Record<
  number,
  { label: string; description: string }
> = {
  1: {
    label: "함께 제작",
    description: "특별한 상품 혹은 이벤트 등을 함께 만들어요.",
  },
  2: {
    label: "함께 할인",
    description: "함께 할인하면 더 많은 손님이 찾아와요.",
  },
  3: {
    label: "공간 공유",
    description: "빈 시간 혹은 사용하지 않는 공간을 쉐어해요.",
  },
  4: {
    label: "공동 구매",
    description: "함께 구매하면 더 저렴하게 살 수 있어요.",
  },
  5: { label: "소상 테스트", description: "소상 테스트 수정 테스트1" },
};

export const AGREEMENT_TYPES_META: Record<
  number,
  { label: string; description?: string }
> = {
  1: { label: "장기 판매" },
  2: { label: "정기 판매" },
  3: { label: "이벤트" },
  4: { label: "전시" },
  5: { label: "행사" },
  6: { label: "기타" },
};

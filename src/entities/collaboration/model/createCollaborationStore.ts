import { create } from "zustand";
import { ImageUploaderStore } from "@/shared/store/imageUploaderStore";

// 소상팩 생성 단계 배열
export const steps = [
  { key: "method", label: "소상팩 방식" },
  { key: "people", label: "소상팩 인원" },
  { key: "content", label: "소상팩 내용" },
  { key: "agreeTerms", label: "주의사항" },
] as const;

export const stepTitles: Record<Step, string> = {
  method: "원하시는 소상팩 방식을 선택해주세요",
  people: "희망하는 참여 인원을 선택해주세요",
  content: "상세 내용을 작성해주세요",
  agreeTerms: "",
};

export type Step = (typeof steps)[number]["key"];

interface CreateCollaborationState {
  step: Step; // 전체 단계
  method: number; // 소상팩 타입
  detailCategory: number | undefined; // 하위 카테고리
  participantCount: number; // 참여 인원
  title: string; // 소상팩 제목
  goals: string[]; // 소상팩 목적 (여러 개)
  description: string; // 상세 내용
  startDate: Date | undefined; // 시작일
  endDate: Date | undefined; // 종료일
  imageUrl: string[]; // 이미지 URL
  terms: boolean; // 약관 동의 여부

  isNextDisabled: boolean; // 다음 단계로 진행할 수 있는지 여부

  // 특정 필드 값을 업데이트하는 함수
  updateField: <K extends keyof CreateCollaborationState>(
    field: K,
    value: CreateCollaborationState[K]
  ) => void;
  increaseParticipant: () => void; // 참여 인원 증가 함수
  decreaseParticipant: () => void; // 참여 인원 감소 함수
  nextStep: () => void; // 다음 단계로 진행하는 함수
  prevStep: () => void; // 이전 단계로 돌아가는 함수
  reset: () => void; // 상태를 초기화하는 함수
}

const defaultState = {
  step: "method",
  method: 0,
  detailCategory: undefined,
  participantCount: 0,
  title: "안녕하세요, 저는 (지역/상호명)에서 (업종/가게명)을 운영하는 사장님입니다. 함께 협업할 (업종 또는 분야) 사장님을 찾습니다.",
  goals: [],
  description: "이번에 (참여 목적이나 계기 — 예: 행사에 참여하려고 하거나, 시즌 이벤트를 준비하려고) 합니다. (함께 하고 싶은 협업 내용 — 예: 공동 판매, 이벤트 진행 등)을 함께할 (찾고 있는 업종/가게 유형) 사장님을 찾습니다.",
  startDate: undefined,
  endDate: undefined,
  imageUrl: [],
  terms: false,
  isNextDisabled: true,
} satisfies Omit<
  CreateCollaborationState,
  | "updateField"
  | "increaseParticipant"
  | "decreaseParticipant"
  | "nextStep"
  | "prevStep"
  | "reset"
>;

export const createCollaborationStore = create<CreateCollaborationState>(
  (set, get) => ({
    ...defaultState,

    // 필드 업데이트
    updateField: (field, value) =>
      set((state) => {
        const prev = state[field];

        const isPrimitive =
          typeof prev !== "object" || prev === null || Array.isArray(prev);

        const isSame = isPrimitive && prev === value;

        if (isSame) return state;

        return { ...state, [field]: value };
      }),

    // 참여 인원 증가
    increaseParticipant: () => {
      const state = get();
      const next = (state.participantCount ?? 0) + 1;
      set({ participantCount: next });
    },

    // 참여 인원 감소
    decreaseParticipant: () => {
      const state = get();
      if ((state.participantCount ?? 0) > 2) {
        const next = (state.participantCount ?? 0) - 1;
        set({ participantCount: next });
      }
    },

    // 다음 단계 진행
    nextStep: () => {
      set((state) => {
        const currentIndex = steps.findIndex((s) => s.key === state.step);
        if (!state.isNextDisabled && currentIndex < steps.length - 1) {
          return { step: steps[currentIndex + 1].key, isNextDisabled: true };
        }
        return state;
      });
    },

    // 이전 단계
    prevStep: () => {
      set((state) => {
        const currentIndex = steps.findIndex((s) => s.key === state.step);
        if (currentIndex > 0) {
          return { step: steps[currentIndex - 1].key, isNextDisabled: false };
        }
        return state;
      });
    },

    // 상태 초기화
    reset: () => {
      set(defaultState);
      ImageUploaderStore.getState().resetImages();
    },
  })
);

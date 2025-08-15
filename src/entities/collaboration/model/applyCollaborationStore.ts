import { create } from "zustand";

// 소상팩 신청 단계 배열
export const applySteps = [
  { key: "agreeTerms", label: "주의사항" },
  { key: "answer", label: "질문 답변" },
  { key: "complete", label: "완료" },
] as const;

export const applyStepTitles: Record<
  ApplyStep,
  { title: string; subtitle: string; description?: string }
> = {
  agreeTerms: {
    title: "꼭 확인해주세요!",
    subtitle: "원활한 소상팩을 위해",
  },
  answer: {
    title: "답변을 작성해주세요.",
    subtitle: "주최자의 질문에",
    description: "작성된 답변은 주최자에게만 공개됩니다.",
  },
  complete: {
    title: "승인 시 카톡으로 알려드릴게요.",
    subtitle: "소상팩 신청 완료!",
  },
};

export type ApplyStep = (typeof applySteps)[number]["key"];

interface ApplyCollaborationState {
  step: ApplyStep; // 전체 단계
  terms: boolean; // 약관 동의 여부
  answer: string; // 질문의 답변

  isNextDisabled: boolean; // 다음 단계로 진행할 수 있는지 여부

  // 특정 필드 값을 업데이트하는 함수
  updateField: <K extends keyof ApplyCollaborationState>(
    field: K,
    value: ApplyCollaborationState[K]
  ) => void;
  nextStep: () => void; // 다음 단계로 진행하는 함수
  prevStep: () => void; // 이전 단계로 돌아가는 함수
  reset: () => void; // 상태 초기화 함수
}

export const applyCollaborationStore = create<ApplyCollaborationState>(
  (set) => ({
    step: "agreeTerms",
    terms: false,
    answer: "",

    isNextDisabled: true,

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

    // 다음 단계 진행
    nextStep: () => {
      set((state) => {
        const currentIndex = applySteps.findIndex((s) => s.key === state.step);
        if (!state.isNextDisabled && currentIndex < applySteps.length - 1) {
          return {
            step: applySteps[currentIndex + 1].key,
            isNextDisabled: true,
          };
        }
        return state;
      });
    },

    // 이전 단계
    prevStep: () => {
      set((state) => {
        const currentIndex = applySteps.findIndex((s) => s.key === state.step);
        if (currentIndex > 0) {
          return {
            step: applySteps[currentIndex - 1].key,
            isNextDisabled: false,
          };
        }
        return state;
      });
    },

    reset: () => {
      set({
        step: "agreeTerms",
        terms: false,
        answer: "",
        isNextDisabled: true,
      });
    },
  })
);

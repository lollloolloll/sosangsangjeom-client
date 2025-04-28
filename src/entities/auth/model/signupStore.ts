import { create } from "zustand";

// 회원가입 단계 배열
const steps = ["agreement", "userType", "ownerInfo", "storeInfo"] as const;

type Step = (typeof steps)[number];

interface Terms {
  service: boolean;
  privacy: boolean;
  location: boolean;
}

interface SignupState {
  step: Step; // 전체 회원가입 단계
  ownerInfoStep: number; // 사장님 회원정보 입력 단계
  storeInfoStep: number; // 사장님 가게정보 입력 단계
  // consumerStep: number;     // 소비자 회원가입 단계
  terms: Terms; // 개별 약관 동의 상태 관리
  userType: string; // 사용자의 유형
  name: string; // 이름
  phone: string; // 휴대폰 번호
  code: string; // 휴대폰 인증 번호
  storeName: string; // 가게 이름
  address: string; // 가게 주소
  detailAddress: string; // 가게 상세 주소
  isNextDisabled: boolean; // 다음 단계로 진행할 수 있는지 여부

  // 특정 필드 값을 업데이트하는 함수
  updateField: <K extends keyof SignupState>(
    field: K,
    value: SignupState[K]
  ) => void;
  setOwnerInfoStep: (step: number) => void;
  setStoreInfoStep: (step: number) => void;
  // setConsumerStep: (step: number) => void;
  updateTerms: (terms: Partial<Terms>) => void; // 약관 동의 상태를 업데이트하는 함수
  checkAllTerms: () => void; // 모든 약관 동의 여부를 한 번에 변경하는 함수
  nextStep: () => void; // 다음 단계로 진행하는 함수
  prevStep: () => void; // 이전 단계로 돌아가는 함수
}

export const useSignupStore = create<SignupState>((set) => ({
  step: "storeInfo",
  ownerInfoStep: 0,
  storeInfoStep: 0,
  userType: "",
  name: "",
  phone: "",
  code: "",
  storeName: "",
  address: "",
  detailAddress: "",
  terms: { service: false, privacy: false, location: false },
  isNextDisabled: true,

  // 필드 업데이트
  updateField: (key, value) =>
    set((state) => {
      if (state[key] === value) return state;
      return { ...state, [key]: value };
    }),

  // 사장님 회원가입 단계 설정
  setOwnerInfoStep: (ownerInfoStep) => set({ ownerInfoStep }),
  setStoreInfoStep: (storeInfoStep) => set({ storeInfoStep }),

  // 소비자 회원가입 단계 설정
  // setConsumerStep: (consumerStep) => set({ consumerStep }),

  // 약관 동의 상태 업데이트
  updateTerms: (terms) => {
    set((state) => {
      const updatedTerms = { ...state.terms, ...terms };
      const allChecked = Object.values(updatedTerms).every(Boolean);

      return {
        terms: updatedTerms,
        isAgreed: allChecked,
        isNextDisabled: !allChecked,
      };
    });
  },

  // 모든 약관 동의/해제
  checkAllTerms: () => {
    set((state) => {
      const allChecked = !Object.values(state.terms).every(Boolean);
      const updatedTerms = {
        service: allChecked,
        privacy: allChecked,
        location: allChecked,
      };

      return {
        terms: updatedTerms,
        isAgreed: allChecked,
        isNextDisabled: !allChecked,
      };
    });
  },

  // 다음 단계 진행
  nextStep: () => {
    set((state) => {
      const currentIndex = steps.indexOf(state.step);
      if (!state.isNextDisabled && currentIndex < steps.length - 1) {
        return { step: steps[currentIndex + 1], isNextDisabled: true };
      }
      return state;
    });
  },

  // 이전 단계
  prevStep: () => {
    set((state) => {
      const currentIndex = steps.indexOf(state.step);
      if (currentIndex > 0) {
        return {
          step: steps[currentIndex - 1],
          isNextDisabled: false,
        };
      }
      return state;
    });
  },
}));

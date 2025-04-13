import { useCallback, useEffect, useRef, useState } from "react";
import {
  StoreFieldKey,
  StoreFieldValues,
  StepStoreField,
  stepStoreFields,
  validateStoreField,
} from "@/entities/auth";

/**
 * 사장님 가게정보 입력 단계별 입력 필드 제어를 위한 커스텀 훅
 */
export function useStoreStepForm(
  values: StoreFieldValues,
  onComplete: () => void
) {
  const [currentFieldIndex, setCurrentFieldIndex] = useState(0); // 현재 입력 필드 인덱스

  // 각 입력 필드가 터치(blur 등)됐는지 여부를 추적
  const [touched, setTouched] = useState<Record<StoreFieldKey, boolean>>({
    storeName: false,
    address: false,
    detailAddress: false,
  });

  // 각 필드의 ref 저장 (포커스 이동 등에 사용)
  const inputRefs = useRef<Record<StoreFieldKey, HTMLInputElement | null>>({
    storeName: null,
    address: null,
    detailAddress: null,
  });
  // 현재 활성화된 필드의 ref (자동 포커스를 위해)
  const inputRef = useRef<HTMLInputElement | null>(null);

  // 현재 입력 중인 필드 정보 (예: label, placeholder 등)
  const current: StepStoreField = stepStoreFields[currentFieldIndex];

  // 다음 입력 필드로 이동하는 함수
  const handleNext = () => {
    const isLast = currentFieldIndex === stepStoreFields.length - 1;

    if (!isLast) {
      setCurrentFieldIndex((prev) => prev + 1);
    } else {
      onComplete(); // 다음 회원가입 단계로 이동
    }
  };

  // blur 이벤트 시 실행되는 로직 (유효성 검사 + 다음 필드로 자동 이동)
  const handleBlur = () => {
    const value = values[current.key];
    setTouched((prev) => ({ ...prev, [current.key]: true }));
    if (validateStoreField(current.key, value)) handleNext();
  };

  // 현재 필드의 유효성 상태 (버튼 활성화 조건으로 사용됨)
  const isCurrentValid = validateStoreField(current.key, values[current.key]);

  // 각 필드 컴포넌트에서 해당 필드의 ref를 지정하기 위한 콜백
  const setInputRef = useCallback(
    (key: StoreFieldKey) => (el: HTMLInputElement | null) => {
      inputRefs.current[key] = el;
      if (key === current.key) inputRef.current = el;
    },
    [current.key]
  );

  // currentFieldIndex가 바뀔 때마다 해당 인풋으로 포커스 이동
  useEffect(() => {
    const timeout = setTimeout(() => inputRef.current?.focus(), 150);
    return () => clearTimeout(timeout);
  }, [currentFieldIndex]);

  return {
    current,
    currentFieldIndex,
    touched,
    setTouched,
    handleBlur,
    handleNext,
    isCurrentValid,
    setInputRef,
  };
}

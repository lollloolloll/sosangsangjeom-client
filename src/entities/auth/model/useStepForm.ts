import { useCallback, useEffect, useRef, useState } from "react";
import { FieldKey, StepField, stepFields, FieldValues, validateField } from "@/entities/auth"

export function useStepForm(values: FieldValues, onComplete: () => void) {
  const [currentFieldIndex, setCurrentFieldIndex] = useState(0); // 현재 입력 필드 인덱스
  const [touched, setTouched] = useState<Record<FieldKey, boolean>>({
    name: false,
    phone: false,
    code: false,
  });

  // 각 필드에 대한 ref (포커스 제어용)
  const inputRefs = useRef<Record<FieldKey, HTMLInputElement | null>>({
    name: null,
    phone: null,
    code: null,
  });
  const inputRef = useRef<HTMLInputElement | null>(null); // 현재 인풋 ref

  const current: StepField = stepFields[currentFieldIndex]; // 현재 입력 필드
  const isLast = currentFieldIndex === stepFields.length - 1; // 마지막 입력 필드 여부

  // 다음 입력 필드로 이동하는 함수
  const handleNext = () => {
    if (!isLast) {
      setCurrentFieldIndex((prev) => prev + 1);
    } else {
      onComplete(); // 다음 회원가입 단계로 이동
    }
  };

  // blur 시 유효성 검사 후 입력 필드 전환
  const handleBlur = () => {
    const value = values[current.key];
    setTouched((prev) => ({ ...prev, [current.key]: true }));
    if (validateField(current.key, value)) handleNext();
  };

  const isCurrentValid = validateField(current.key, values[current.key]); // 하단 버튼 활성화 여부

  // 각 필드별 ref 지정
  const setInputRef = useCallback(
    (key: FieldKey) => (el: HTMLInputElement | null) => {
      inputRefs.current[key] = el;
      if (key === current.key) inputRef.current = el;
    },
    [current.key]
  );

  // 인풋 자동 포커스 효과 (마운트 이후)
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
    setInputRef,
    isCurrentValid,
  };
}

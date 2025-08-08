"use client";

import { AnimatePresence } from "framer-motion";
import StartImage from "@icons/signup_owner_Info.svg";
import {
  OwnerFieldValues,
  stepOwnerFields,
  signupStore,
  SignupInputField,
  SignupTitle,
  useOwnerStepForm,
} from "@/entities/auth";
import { Button } from "@/shared";

export default function StepOwnerInfo() {
  const name = signupStore((state) => state.name);
  const phone = signupStore((state) => state.phone);
  const ownerInfoStep = signupStore((state) => state.ownerInfoStep);
  const setOwnerInfoStep = signupStore((state) => state.setOwnerInfoStep);
  const nextStep = signupStore((state) => state.nextStep);
  const updateField = signupStore((state) => state.updateField);

  const values: OwnerFieldValues = { name, phone };

  const {
    current,
    currentFieldIndex,
    touched,
    setTouched,
    handleBlur,
    handleNext,
    setInputRef,
    isCurrentValid,
  } = useOwnerStepForm(values, nextStep);

  // 하단 버튼 클릭 핸들러
  const handleNextClick = () => {
    if (stepOwnerFields[currentFieldIndex].key === "phone")
      updateField("isNextDisabled", false);
    handleNext();
  };

  return (
    <div className="flex flex-col h-safe-screen px-4">
      {/* 사장님 회원정보 입력 단계 0 - 본인인증 시작 화면 */}
      {ownerInfoStep === 0 && (
        <>
          <div className="flex flex-col gap-16">
            <SignupTitle
              subtitle="소상상점 시작을 위해"
              title="본인인증을 해주세요."
            />
            <div className="flex justify-center">
              <StartImage />
            </div>
          </div>

          <div className="w-full fixed bottom-5 left-0 px-4">
            <Button
              variant="primary"
              size="lg"
              isRounded
              className="w-full"
              onClick={() => setOwnerInfoStep(1)}
            >
              다음
            </Button>
          </div>
        </>
      )}
      {/* 사장님 회원정보 입력 단계 1 - 이름, 전화번호 입력 */}
      {ownerInfoStep === 1 && (
        <>
          <div className="flex-1 overflow-y-auto pb-32">
            <SignupTitle title={current.title} />

            <div className="flex flex-col gap-10 mt-5">
              <AnimatePresence>
                {[...stepOwnerFields]
                  .slice(0, currentFieldIndex + 1)
                  .reverse() // 새 필드가 위로 추가되도록
                  .map((field, i) => {
                    const indexInOriginal = currentFieldIndex - i;
                    const value = values[field.key];

                    return (
                      <SignupInputField
                        key={field.key}
                        field={field}
                        value={value}
                        isCurrent={indexInOriginal === currentFieldIndex}
                        touched={touched[field.key]}
                        onTouched={() =>
                          setTouched((prev) => ({ ...prev, [field.key]: true }))
                        }
                        onBlur={handleBlur}
                        inputRef={setInputRef(field.key)}
                      />
                    );
                  })}
              </AnimatePresence>
            </div>
          </div>
          <div className="w-full fixed bottom-5 left-0 px-4">
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              isRounded
              onClick={handleNextClick}
              isDisabled={!isCurrentValid}
            >
              {current.buttonText}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

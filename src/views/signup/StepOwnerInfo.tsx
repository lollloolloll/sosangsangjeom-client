"use client";

import { AnimatePresence } from "framer-motion";
import StartImage from "@icons/signup_owner_Info.svg";
import clsx from "clsx";
import { useEffect, useState } from "react";
import {
  OwnerFieldValues,
  stepOwnerFields,
  signupStore,
  SignupInputField,
  SignupTitle,
  useOwnerStepForm,
} from "@/entities/auth";
import { Button, mobileCtaPadding, BottomCTA } from "@/shared";

export default function StepOwnerInfo() {
  const name = signupStore((state) => state.name);
  const phone = signupStore((state) => state.phone);
  const ownerInfoStep = signupStore((state) => state.ownerInfoStep);
  const setOwnerInfoStep = signupStore((state) => state.setOwnerInfoStep);
  const nextStep = signupStore((state) => state.nextStep);
  const updateField = signupStore((state) => state.updateField);

  const values: OwnerFieldValues = { name, phone };

  const [bottom, setBottom] = useState(0);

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
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const handler = () => {
      const offset = window.innerHeight - viewport.height - viewport.offsetTop;
      setBottom(offset > 0 ? offset : 0);
    };
    viewport.addEventListener("resize", handler);
    viewport.addEventListener("scroll", handler);

    return () => {
      viewport.removeEventListener("resize", handler);
      viewport.removeEventListener("scroll", handler);
    };
  });

  return (
    <>
      {/* 사장님 회원정보 입력 단계 0 - 본인인증 시작 화면 */}
      {ownerInfoStep === 0 && (
        <div className="flex-1 min-h-0 flex flex-col bg-gray-100">
          <main
            className={clsx(
              "flex-1 min-h-0 overflow-y-auto px-4",
              mobileCtaPadding
            )}
          >
            <SignupTitle
              subtitle="소상상점 시작을 위해"
              title="본인인증을 해주세요."
            />
            <StartImage />
          </main>

          <BottomCTA
            desktopVariant="sticky"
            maxWidthClassName="max-w-screen-sm"
            style={{ bottom: `${bottom}px` }}
          >
            <Button
              variant="primary"
              size="lg"
              isRounded
              className="w-full"
              onClick={() => setOwnerInfoStep(1)}
            >
              다음
            </Button>
          </BottomCTA>
        </div>
      )}
      {/* 사장님 회원정보 입력 단계 1 - 이름, 전화번호 입력 */}
      {ownerInfoStep === 1 && (
        <div className="flex-1 min-h-0 flex flex-col bg-gray-100">
          <main
            className={clsx(
              "flex-1 min-h-0 overflow-y-auto px-4",
              mobileCtaPadding
            )}
          >
            <SignupTitle title={current.title} />

            <div className="flex flex-col gap-10 mt-5">
              <AnimatePresence>
                {[...stepOwnerFields]
                  .slice(0, currentFieldIndex + 1)
                  .reverse() // 새 필드가 위로 추가되도록
                  .map((field, i) => {
                    const indexInOriginal = currentFieldIndex - i;
                    const value = values[field.key];
                    const isCurrentField =
                      indexInOriginal === currentFieldIndex;

                    return (
                      <SignupInputField
                        key={field.key}
                        field={field}
                        value={value}
                        isCurrent={indexInOriginal === currentFieldIndex}
                        touched={touched[field.key]}
                        onTouched={() =>
                          setTouched((prev) => ({
                            ...prev,
                            [field.key]: true,
                          }))
                        }
                        onKeyDown={(e) => {
                          if (!isCurrentField) return;

                          if (e.key === "Enter") {
                            e.preventDefault(); // 기본 submit 방지
                            e.stopPropagation(); // 부모로 이벤트 버블링 방지
                            handleNextClick(); // 여기서 바로 처리
                          }
                        }}
                        onBlur={handleBlur}
                        inputRef={setInputRef(field.key)}
                        inputProps={{
                          // 현재 필드 여부 + 마지막 필드 여부로 enterKeyHint 결정
                          enterKeyHint:
                            isCurrentField &&
                            currentFieldIndex < stepOwnerFields.length - 1
                              ? "next"
                              : "done",
                          inputMode:
                            field.key === "phone" ? "numeric" : undefined,
                        }}
                      />
                    );
                  })}
              </AnimatePresence>
            </div>
          </main>
          <BottomCTA
            desktopVariant="sticky"
            maxWidthClassName="max-w-screen-sm"
            style={{ bottom: `${bottom}px` }}
          >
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
          </BottomCTA>
        </div>
      )}
    </>
  );
}

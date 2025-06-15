"use client";

import { signupStore, SignupTitle, TermsCheckbox } from "@/entities/auth";
import { Button } from "@/shared";

export default function StepAgreement() {
  const terms = signupStore((state) => state.terms);
  const updateTerms = signupStore((state) => state.updateTerms);
  const checkAllTerms = signupStore((state) => state.checkAllTerms);
  const nextStep = signupStore((state) => state.nextStep);
  const isNextDisabled = signupStore((state) => state.isNextDisabled);

  // 전체 동의 버튼 클릭 시 모든 체크박스 상태 업데이트
  const handleAllAgreeToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    checkAllTerms();
  };

  // 개별 체크박스 변경 시 호출되는 함수
  const handleTermChange = (key: keyof typeof terms) => {
    updateTerms({ [key]: !terms[key] });
  };

  return (
    <div className="flex flex-col px-4">
      <SignupTitle
        subtitle="소상상점 이용을 위해"
        title="필수 약관에 동의해주세요."
      />

      <div className="flex flex-col gap-8 py-4 mt-1">
        {/* 전체 동의 버튼 */}
        <Button
          variant="check"
          isSignupStep
          onClick={handleAllAgreeToggle}
          isChecked={Object.values(terms).every(Boolean)}
        >
          필수 약관에 동의합니다.
        </Button>

        {/* 개별 약관 동의 체크박스 */}
        <div className="flex flex-col pl-3 gap-5">
          <TermsCheckbox
            isChecked={terms.service}
            onChange={() => handleTermChange("service")}
          >
            (필수) 소상상점 서비스 이용약관
          </TermsCheckbox>
          <TermsCheckbox
            isChecked={terms.privacy}
            onChange={() => handleTermChange("privacy")}
          >
            (필수) 개인정보 수집 및 이용 동의
          </TermsCheckbox>
          <TermsCheckbox
            isChecked={terms.location}
            onChange={() => handleTermChange("location")}
          >
            (필수) 위치정보 이용 동의 및 위치기반서비스 이용약관
          </TermsCheckbox>
        </div>
      </div>

      <div className="w-full fixed bottom-5 left-0 px-4 z-10">
        <Button
          variant="primary"
          size="lg"
          className="w-full"
          isRounded
          onClick={nextStep}
          isDisabled={isNextDisabled}
        >
          다음
        </Button>
      </div>
    </div>
  );
}

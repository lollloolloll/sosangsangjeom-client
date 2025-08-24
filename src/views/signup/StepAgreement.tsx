"use client";

import clsx from "clsx";
import { useRouter } from "next/navigation";
import {
  signupStore,
  SignupTitle,
  TERMS_TYPE,
  TermsCheckbox,
} from "@/entities/auth";
import { Button, mobileCtaPadding, BottomCTA } from "@/shared";

export default function StepAgreement() {
  const router = useRouter();

  const terms = signupStore((state) => state.terms);
  const updateTerms = signupStore((state) => state.updateTerms);
  const checkAllTerms = signupStore((state) => state.checkAllTerms);
  const nextStep = signupStore((state) => state.nextStep);
  const isNextDisabled = signupStore((state) => state.isNextDisabled);

  // 전체 동의 버튼 클릭
  const handleAllAgreeToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    checkAllTerms();
  };

  // 개별 체크박스 변경
  const handleTermChange = (key: keyof typeof terms) => {
    updateTerms({ [key]: !terms[key] });
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-gray-200">
      {/* 스크롤 가능한 본문 영역 (버튼 높이만큼 바닥 패딩 확보) */}
      <main
        className={clsx(
          "flex-1 min-h-0 overflow-y-auto px-4",
          mobileCtaPadding
        )}
      >
        <SignupTitle
          subtitle="소상상점 이용을 위해"
          title="필수 약관에 동의해주세요."
        />

        <div className="flex flex-col gap-8 py-4 mt-1">
          {/* 전체 동의 */}
          <Button
            variant="check"
            isSignupStep
            onClick={handleAllAgreeToggle}
            isChecked={Object.values(terms).every(Boolean)}
          >
            필수 약관에 동의합니다.
          </Button>

          {/* 개별 약관 */}
          <div className="flex flex-col pl-3 gap-5">
            <TermsCheckbox
              isChecked={terms.service}
              onChange={() => handleTermChange("service")}
              onClick={() =>
                router.push(`/signup/terms/${TERMS_TYPE.TERMS_OF_USE}`)
              }
            >
              (필수) 소상상점 서비스 이용약관
            </TermsCheckbox>
            <TermsCheckbox
              isChecked={terms.privacy}
              onChange={() => handleTermChange("privacy")}
              onClick={() =>
                router.push(`/signup/terms/${TERMS_TYPE.PRIVACY_POLICY}`)
              }
            >
              (필수) 개인정보 수집 및 이용 동의
            </TermsCheckbox>
            <TermsCheckbox
              isChecked={terms.location}
              onChange={() => handleTermChange("location")}
              onClick={() =>
                router.push(
                  `/signup/terms/${TERMS_TYPE.LOCATION_BASED_SERVICE}`
                )
              }
            >
              (필수) 위치정보 이용 동의 및 위치기반서비스 이용약관
            </TermsCheckbox>
          </div>
        </div>
      </main>

      <BottomCTA
        desktopVariant="sticky"
        maxWidthClassName="max-w-screen-sm"
        className="bg-gray-200"
      >
        <Button
          variant="primary"
          size="lg"
          className="w-full h-14"
          isRounded
          onClick={nextStep}
          isDisabled={isNextDisabled}
        >
          다음
        </Button>
      </BottomCTA>
    </div>
  );
}

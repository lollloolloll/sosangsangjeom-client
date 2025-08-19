"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import toast from "react-hot-toast"; // Added import
import {
  ApplyStepAgreeTerms,
  ApplyStepAnswer,
  ApplyStepComplete,
} from "@/views/collaboration";
import Header from "@/widgets/header/ui/Header";
import { SignupTitle } from "@/entities/auth";
import {
  applyCollaborationStore,
  ApplyStep,
  applySteps,
  applyStepTitles,
} from "@/entities/collaboration";
import { useUserStore } from "@/entities/user"; // Added import

export default function CollaborationsApplyPage() {
  const router = useRouter();
  const { user, isLoading } = useUserStore(); // Get user and isLoading
  const step = applyCollaborationStore((s) => s.step) as ApplyStep;
  const prevStep = applyCollaborationStore((s) => s.prevStep);
  const currentLabel = applySteps.find((s) => s.key === step)?.label ?? "";
  const reset = applyCollaborationStore((s) => s.reset);

  const { title, subtitle, description } = applyStepTitles[step];

  // User status checks
  useEffect(() => {
    if (isLoading) {
      // Still loading user data, do nothing yet
      return;
    }

    if (!user) {
      toast.error("로그인이 필요한 서비스예요. 로그인 후 다시 시도해 주세요.");
      router.replace("/login");
      return;
    }

    if (!user.store || user.store.length === 0) {
      toast("소상팩을 신청하려면 상점 등록이 필요해요!", { icon: "🏪" });
      router.replace("/signup"); // Assuming /signup is the correct path for store registration
      return;
    }
  }, [user, isLoading, router]); // Add router to dependencies

  const handleBack = () => {
    if (step === "agreeTerms") {
      router.back();
    } else {
      prevStep();
    }
  };

  useEffect(() => {
    return () => {
      reset(); // 페이지 떠날 때 초기화
    };
  }, [reset]);

  // Render null or loading state while checking user status
  if (isLoading || !user || !user.store || user.store.length === 0) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p>사용자 정보 확인 중...</p>
      </div>
    );
  }

  return (
    <div className="h-screen overflow-hidden flex flex-col">
      <Header
        variant="back"
        currentStep={currentLabel}
        onBackClick={handleBack}
        className="px-2"
      />

      <form
        className="px-4 flex-1 min-h-0 overflow-hidden flex flex-col"
        onSubmit={(e) => e.preventDefault()}
      >
        <SignupTitle
          subtitle={subtitle}
          title={title}
          description={description}
        />

        {step === "agreeTerms" && <ApplyStepAgreeTerms />}
        {step === "answer" && <ApplyStepAnswer />}
        {step === "complete" && <ApplyStepComplete />}
      </form>
    </div>
  );
}

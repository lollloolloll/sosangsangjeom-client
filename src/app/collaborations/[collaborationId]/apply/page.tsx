"use client";

import { useRouter } from "next/navigation";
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

export default function CollaborationsApplyPage() {
  const router = useRouter();
  const step = applyCollaborationStore((s) => s.step) as ApplyStep;
  const prevStep = applyCollaborationStore((s) => s.prevStep);
  const currentLabel = applySteps.find((s) => s.key === step)?.label ?? "";

  const { title, subtitle, description } = applyStepTitles[step];

  const handleBack = () => {
    if (step === "agreeTerms") {
      router.back();
    } else {
      prevStep();
    }
  };

  return (
    <div className="h-screen overflow-hidden flex flex-col">
      <Header
        variant="back"
        currentStep={currentLabel}
        onBackClick={handleBack}
        className="px-2"
      />

      <form className="px-4" onSubmit={(e) => e.preventDefault()}>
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

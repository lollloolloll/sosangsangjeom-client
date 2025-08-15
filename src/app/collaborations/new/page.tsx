"use client";

import {
  StepAgreeTerms,
  StepContent,
  StepMethod,
  StepPeople,
} from "@/views/collaboration";
import Header from "@/widgets/header/ui/Header";
import {
  CollaborationCreateTitle,
  createCollaborationStore,
  steps,
  stepTitles,
} from "@/entities/collaboration";
import { SignupTitle } from "@/entities/auth";
import { useRouter } from "next/navigation";

export default function CollaborationsNewPage() {
  const router = useRouter();
  const step = createCollaborationStore((s) => s.step);
  const prevStep = createCollaborationStore((s) => s.prevStep);
  const currentLabel = steps.find((s) => s.key === step)?.label ?? "";

  const handleBack = () => {
    if (step === "method") {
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

      <form
        className="px-4 flex-1 min-h-0 overflow-hidden flex flex-col"
        onSubmit={(e) => e.preventDefault()}
      >
        {step === "agreeTerms" ? (
          <SignupTitle
            subtitle="원활한 소상팩을 위해"
            title="꼭 확인해주세요!"
          />
        ) : (
          <CollaborationCreateTitle title={stepTitles[step]} />
        )}

        {step === "method" && <StepMethod />}
        {step === "people" && <StepPeople />}
        {step === "content" && <StepContent />}
        {step === "agreeTerms" && <StepAgreeTerms />}
      </form>
    </div>
  );
}

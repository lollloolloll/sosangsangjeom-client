"use client";

import { StepAgreement, StepOwnerInfo, StepStoreInfo } from "@/views/signup";
import Header from "@/widgets/header/ui/Header";
import { signupStore } from "@/entities/auth";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();
  const step = signupStore((state) => state.step);
  const ownerInfoStep = signupStore((state) => state.ownerInfoStep);
  const storeInfoStep = signupStore((state) => state.storeInfoStep);
  const prevStep = signupStore((state) => state.prevStep);
  const setOwnerInfoStep = signupStore((state) => state.setOwnerInfoStep);
  const setStoreInfoStep = signupStore((state) => state.setStoreInfoStep);

  const handleBack = () => {
    if (step === "agreement") router.back();
    else if (step === "ownerInfo") {
      if (ownerInfoStep > 0) setOwnerInfoStep(ownerInfoStep - 1);
      else prevStep();
    } else if (step === "storeInfo") {
      if (storeInfoStep > 0) setStoreInfoStep(storeInfoStep - 1);
      else prevStep();
    }
  };

  const headerDisabled = step === "storeInfo" && storeInfoStep === 1;
  const bgColorClass = step === "agreement" ? "bg-gray-200" : "bg-white";

  return (
    <div
      className={[
        "w-full flex flex-col",
        "min-h-screen",
        "supports-[height:100dvh]:min-h-[100dvh]",
        "supports-[height:100svh]:min-h-[100svh]",
        bgColorClass,
      ].join(" ")}
    >
      {!headerDisabled && (
        <Header
          variant="back"
          onBackClick={handleBack}
          className={`px-2 ${bgColorClass}`}
        />
      )}

      <form
        onSubmit={(e) => e.preventDefault()}
        className="flex-1 min-h-0 flex flex-col"
      >
        {step === "agreement" && <StepAgreement />}
        {/* {step === "userType" && <StepUserType />} */}
        {step === "ownerInfo" && <StepOwnerInfo />}
        {step === "storeInfo" && <StepStoreInfo />}
      </form>
    </div>
  );
}

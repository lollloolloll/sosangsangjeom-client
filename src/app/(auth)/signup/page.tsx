"use client";

import {
  StepAgreement,
  StepUserType,
  StepOwnerInfo,
  StepStoreInfo,
} from "@/views/signup";
import Header from "@/widgets/header/ui/Header";
import { useSignupStore } from "@/entities/auth";

export default function SignupPage() {
  const step = useSignupStore((state) => state.step);
  const ownerInfoStep = useSignupStore((state) => state.ownerInfoStep);
  const storeInfoStep = useSignupStore((state) => state.storeInfoStep);
  const prevStep = useSignupStore((state) => state.prevStep);
  const setOwnerInfoStep = useSignupStore((state) => state.setOwnerInfoStep);
  const setStoreInfoStep = useSignupStore((state) => state.setStoreInfoStep);

  const handleBack = () => {
    if (step === "ownerInfo" && ownerInfoStep > 0) {
      setOwnerInfoStep(ownerInfoStep - 1);
    } else if (step === "storeInfo" && storeInfoStep > 0) {
      setStoreInfoStep(storeInfoStep - 1);
    } else {
      prevStep();
    }
  };

  const headerDisabled = step === "storeInfo" && storeInfoStep === 1;

  return (
    <div className="h-screen overflow-hidden flex flex-col px-2">
      {!headerDisabled && <Header variant="back" onBackClick={handleBack} />}

      <form className="px-2" onSubmit={(e) => e.preventDefault()}>
        {step === "agreement" && <StepAgreement />}
        {step === "userType" && <StepUserType />}
        {step === "ownerInfo" && <StepOwnerInfo />}
        {step === "storeInfo" && <StepStoreInfo />}
      </form>
    </div>
  );
}

"use client";

import { useSignupStore } from "@/entities/auth";
import { StepAgreement, StepUserType, StepBusiness, StepConsumer } from "@/views/signup";
import Back from "@icons/20/back.svg"

export default function SignupPage() {
  const { step, businessStep, consumerStep,  prevStep, setBusinessStep, setConsumerStep } = useSignupStore();

  const handleBack = () => {
    if (step === "business" && businessStep > 0) {
      setBusinessStep(businessStep - 1);
    } 
    else if (step === "consumer" && consumerStep > 0) {
      setConsumerStep(consumerStep - 1);
    } 
    else {
      prevStep();
    }
  };

  return (
    <div className="h-screen overflow-hidden flex flex-col">
      {/* Header 컴포넌트로 교체 예정 */}
      <div className="flex items-center w-full min-h-[3.25rem]">
        <button type="button" onClick={handleBack}>
          <Back/>
        </button>
      </div>
      
      <form onSubmit={(e) => e.preventDefault()}>
        {step === "agreement" && <StepAgreement />}
        {step === "userType" && <StepUserType />}
        {step === "business" && <StepBusiness />}
        {step === "consumer" && <StepConsumer />}
      </form>
    </div>
  );
}

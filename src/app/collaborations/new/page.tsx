"use client";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useEffect } from "react";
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
import { useUserStore } from "@/entities/user";

export default function CollaborationsNewPage() {
  const router = useRouter();
  const { user, isLoading } = useUserStore();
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

  useEffect(() => {
    if (isLoading) {
      return;
    }

    if (!user) {
      toast.error("로그인이 필요한 서비스예요. 로그인 후 다시 시도해 주세요.");
      router.replace("/login");
      return;
    }

    if (!user.store || user.store.length === 0) {
      toast("소상팩을 생성하려면 상점 등록이 필요해요!", { icon: "🏪" });
      router.replace("/signup"); // 또는 '/shop/register'
      return;
    }
  }, [isLoading, user, router]);

  // 렌더링 차단 로직 (깜빡임 방지)
  if (isLoading || !user || !user.store || user.store.length === 0) {
    return <p className="p-4">불러오는 중...</p>;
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

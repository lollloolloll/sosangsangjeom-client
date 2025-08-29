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

    // 상점 등록 여부 및 역할에 따른 분기 처리
    if (!user.store || user.store.length === 0) {
      if (user.role === "USER") {
        // USER 역할이지만 상점이 없는 경우 (관리자 승인 대기 중)
        toast("상점 등록 요청이 완료되었어요. 관리자 승인 대기 중입니다.", {
          icon: "⏳",
        });
        router.replace("/"); // 이전 페이지로 돌아가기
        return;
      } else if (user.role === "SOCIAL_GUEST") {
        // SOCIAL_GUEST 역할이며 상점이 없는 경우 (상점 등록 필요)
        toast("소상팩을 생성하려면 상점 등록이 필요해요!", { icon: "🏪" });
        router.replace("/signup"); // 상점 등록 페이지로 리다이렉트
        return;
      }
    }
  }, [isLoading, user, router]);

  // 렌더링 차단 로직 (깜빡임 방지)
  // 로딩 중이거나, 리다이렉션이 필요한 상태(user나 store가 없는 경우)일 때는
  // 로딩 화면을 보여주어 실제 페이지 내용이 잠시 보이는 것을 방지합니다.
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

// src/app/terms/[type]/page.tsx

"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getTerms, TERMS_TYPE } from "@/entities/auth"; // 팀원이 만든 getTerms 함수 재사용
import Header from "@/widgets/header/ui/Header";

// 약관 종류에 따라 헤더 제목을 설정하는 함수
const getTitle = (type: TERMS_TYPE) => {
  switch (type) {
    case TERMS_TYPE.TERMS_OF_USE:
      return "서비스 이용약관";
    case TERMS_TYPE.PRIVACY_POLICY:
      return "개인정보 처리방침";
    case TERMS_TYPE.LOCATION_BASED_SERVICE:
      return "위치정보 이용약관";
    default:
      return "약관 상세";
  }
};

export default function GeneralTermsPage() {
  const router = useRouter();
  const params = useParams();
  const type = params?.type as TERMS_TYPE;

  const [url, setUrl] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!type) return;

    const fetchTerms = async () => {
      setIsLoading(true);
      try {
        const res = await getTerms();
        const selected = res.data.find((term) => term.type === type);
        if (selected && typeof selected.url === "string") {
          setUrl(selected.url);
        }
      } catch (error) {
        console.error("약관을 불러오는데 실패했습니다:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTerms();
  }, [type]);

  return (
    <div className="w-full h-screen flex flex-col bg-white">
      <Header
        variant="back"
        onBackClick={() => router.back()}
        currentStep={getTitle(type)}
        className="px-2"
      />
      <div className="flex-1 w-full">
        {isLoading ? (
          <p className="text-center mt-20">약관을 불러오는 중입니다...</p>
        ) : url ? (
          <iframe src={url} className="w-full h-full h-[90vh] px-4 pb-20" />
        ) : (
          <p className="text-center mt-20">약관 정보를 찾을 수 없습니다.</p>
        )}
      </div>
    </div>
  );
}

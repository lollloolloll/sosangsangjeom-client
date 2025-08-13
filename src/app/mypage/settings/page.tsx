"use client";

import { useRouter } from "next/navigation";
import Header from "@/widgets/header/ui/Header";
import { LinkListItem } from "@/shared";
import { useAuthStore, TERMS_TYPE } from "@/entities/auth";

export default function SettingPage() {
  const router = useRouter();
  const clearAccessToken = useAuthStore((s) => s.clearAccessToken);

  return (
    <div className="h-screen overflow-auto w-full bg-gray-200 pb-24">
      {/* 헤더 */}
      <div>
        <Header
          variant="back"
          className="bg-gray-100"
          currentStep="설정"
          onBackClick={() => {
            router.back();
          }}
        />
      </div>

      <div className="flex flex-col py-2 bg-gray-100 border-b border-gray-300">
        {/* <LinkListItem href="" title="사용자 정보 수정" />
        <LinkListItem href="" title="1:1 문의" />
        <LinkListItem href="" title="공지사항" /> */}
        <LinkListItem
          href={`/terms/${TERMS_TYPE.TERMS_OF_USE}`}
          title="서비스 이용약관"
        />
        <LinkListItem
          href={`/terms/${TERMS_TYPE.PRIVACY_POLICY}`}
          title="개인정보 처리방침"
        />
        <button
          className="text-left pl-4 py-3"
          onClick={() => {
            clearAccessToken();
            router.replace("/login");
          }}
        >
          <span className="text-body font-bold text-Wild-Watermelon-500">
            로그아웃
          </span>
        </button>
      </div>
    </div>
  );
}

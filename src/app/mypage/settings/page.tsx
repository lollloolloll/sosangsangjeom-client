"use client";

import { useRouter } from "next/navigation";
import Header from "@/widgets/header/ui/Header";
import { LinkListItem } from "@/shared";

export default function SettingPage() {
  const router = useRouter();

  return (
    <div className="h-screen overflow-auto w-full bg-gray-200 pb-24">
      {/* 헤더 */}
      <div className="px-2">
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
        <LinkListItem href="" title="사용자 정보 수정" />
        <LinkListItem href="" title="1:1 문의" />
        <LinkListItem href="" title="공지사항" />
        <LinkListItem href="" title="서비스 이용약관" />
        <LinkListItem href="" title="개인정보 처리방침" />
        <div className="pl-4 py-3">
          <span className="text-body font-bold text-Wild-Watermelon-500">
            로그아웃
          </span>
        </div>
      </div>
    </div>
  );
}

"use client";
import { usePathname } from "next/navigation";
import Navbar from "@/widgets/navbar/ui/Navbar";

const HIDE_NAV_PATHS = [
  "/",
  "/collaborations/new",
  /^\/collaborations\/\d+\/apply$/,
  /^\/collaborations\/\d+$/,
  /^\/store\/\d+$/,
  /^\/chat\/\d+$/,
  "/onboarding",
  "/signup",
  "/login",
  "/callback",
  "/signup/complete",
  "/mypage/edit",
  /^\/signup\/\d+$/,
  /^\/signup\/terms(?:\/.*)?$/,
];

export default function LayoutWithNav({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const shouldHideNav = HIDE_NAV_PATHS.some((rule) => {
    if (typeof rule === "string") {
      return pathname === rule;
    }
    return rule.test(pathname);
  });

  return (
    <div className="h-full flex flex-col">
      {/* 2. 메인 콘텐츠 영역 */}
      {/*    - flex-1: Navbar를 제외한 모든 남은 공간을 차지
        - min-h-0: flex-1 환경에서 자식 요소가 부모를 넘어서는 것을 방지 (필수)
        - overflow-hidden: 이 컴포넌트 자체는 스크롤되지 않도록 방지
    */}
      <main className="flex-1 min-h-0 overflow-hidden">{children}</main>

      {/* 3. Navbar (조건부 렌더링) */}
      {/* Navbar는 position: fixed 이므로 레이아웃 흐름에 영향을 주지 않음 */}
      {!shouldHideNav && <Navbar />}
    </div>
  );
}

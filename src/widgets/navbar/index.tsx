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
    <div className="flex justify-center w-full max-w-none md:max-w-[600px] flex-1 overflow-auto pb-16">
      {children}
      {!shouldHideNav && <Navbar />}
    </div>
  );
}

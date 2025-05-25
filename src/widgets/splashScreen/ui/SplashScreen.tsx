"use client";

import LogoIcon from "@icons/logo/logo_white.svg";

export default function SplashScreen() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col gap-4 bg-Chateau-Green-400 items-center justify-center">
      <LogoIcon />
      <p className="font-nps text-gray-100 text-title-l font-bold">소상상점</p>
    </div>
  );
}

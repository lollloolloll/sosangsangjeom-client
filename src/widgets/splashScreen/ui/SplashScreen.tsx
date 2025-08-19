"use client";

import Image from "next/image";

export default function SplashScreen() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col gap-4 bg-Chateau-Green-400 items-center justify-center">
      <Image
        src="/icons/logo/logo_white.svg"
        width={120}
        height={120}
        alt="logo"
      />
      <p className="font-nps text-gray-100 text-title-l font-bold">소상상점</p>
    </div>
  );
}

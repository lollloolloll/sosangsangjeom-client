"use client";

import { useEffect, useState } from "react";
import { usePersistentState } from "@/shared";
import SplashScreen from "./ui/SplashScreen";

const SPLASH_HIDE_KEY = "splash-hidden-until"; // localStorage에 저장할 키 이름

export default function SplashProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // localStorage에 저장된 값과 setter 훅을 가져옴
  const [hideUntil, setHideUntil, isReady] = usePersistentState<string | null>(
    SPLASH_HIDE_KEY,
    null
  );

  const [showSplash, setShowSplash] = useState(false); // splash 표시 여부
  const [isInitialized, setIsInitialized] = useState(false); // localStorage 준비 여부

  useEffect(() => {
    const now = new Date();
    const hideUntilDate = hideUntil ? new Date(hideUntil) : null;

    setIsInitialized(true);

    // 스플래시를 보여줘야 하는 조건
    if (isReady && (!hideUntilDate || now > hideUntilDate)) {
      setShowSplash(true);

      // 3일 뒤까지 저장
      const threeDaysLater = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000);
      setHideUntil(threeDaysLater.toISOString());

      // 1.3초 후 스플래시 종료
      setTimeout(() => setShowSplash(false), 1300);
    }
  }, [hideUntil, setHideUntil]);

  // localStorage에서 값을 아직 읽기 전이면 렌더링하지 않음 (깜빡임 방지)
  if (!isInitialized) return null;

  if (showSplash) return <SplashScreen />;

  return <>{children}</>;
}

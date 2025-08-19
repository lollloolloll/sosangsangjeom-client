"use client";

import { useEffect, useState } from "react";
import SplashScreen from "./ui/SplashScreen";

const SPLASH_SESSION_KEY = "splash-shown";

export default function SplashProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSplashVisible, setIsSplashVisible] = useState(true);
  const [isAppReady, setIsAppReady] = useState(false);

  useEffect(() => {
    const hasSeen = sessionStorage.getItem(SPLASH_SESSION_KEY) === "true";

    if (hasSeen) {
      setIsSplashVisible(false);
      setIsAppReady(true);
    } else {
      sessionStorage.setItem(SPLASH_SESSION_KEY, "true");
      const timer = setTimeout(() => {
        setIsSplashVisible(false);
      }, 1300);

      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    if (!isSplashVisible) {
      setIsAppReady(true);
    }
  }, [isSplashVisible]);

  if (isSplashVisible) {
    return <SplashScreen />;
  }

  if (!isAppReady) {
    return null;
  }

  return <>{children}</>;
}

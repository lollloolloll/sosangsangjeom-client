"use client";

import { useEffect, useState } from "react";
import SplashScreen from "./ui/SplashScreen";

const SPLASH_SESSION_KEY = "splash-shown";

export default function SplashProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showSplash, setShowSplash] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const hasSeen = sessionStorage.getItem(SPLASH_SESSION_KEY) === "true";

    if (!hasSeen) {
      setShowSplash(true);
      sessionStorage.setItem(SPLASH_SESSION_KEY, "true");

      const timer = setTimeout(() => {
        setShowSplash(false);
      }, 1300);

      return () => clearTimeout(timer);
    }

    setChecked(true);
  }, []);

  useEffect(() => {
    if (!showSplash) {
      setChecked(true);
    }
  }, [showSplash]);

  if (!checked) return null;

  if (showSplash) return <SplashScreen />;
  return <>{children}</>;
}

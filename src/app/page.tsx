"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const ONBOARDING_KEY = "onboarding-completed";

export default function AppEntryPage() {
  const router = useRouter();

  useEffect(() => {
    const seen = localStorage.getItem(ONBOARDING_KEY);

    if (seen === "true") {
      router.replace("/home");
    } else {
      localStorage.setItem(ONBOARDING_KEY, "true");
      Promise.resolve().then(() => {
        router.replace("/onboarding");
      });
    }
  }, [router]);

  return null;
}

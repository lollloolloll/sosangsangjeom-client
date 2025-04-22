"use client";

import React from "react";
import { useSignupStore } from "@/entities/auth";

export default function SignupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { step } = useSignupStore();

  const isGrayBackground =
    step === "agreement" || step === "userType" || step === "storeInfo";
  const bgColorClass = isGrayBackground ? "bg-gray-200" : "bg-white";

  return <div className={`h-screen ${bgColorClass}`}>{children}</div>;
}

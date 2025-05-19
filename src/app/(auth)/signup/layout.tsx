"use client";

import React from "react";
import { signupStore } from "@/entities/auth";

export default function SignupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { step } = signupStore();

  const isGrayBackground =
    step === "agreement" || step === "userType" || step === "storeInfo";
  const bgColorClass = isGrayBackground ? "bg-gray-200" : "bg-white";

  return <div className={`h-screen ${bgColorClass}`}>{children}</div>;
}

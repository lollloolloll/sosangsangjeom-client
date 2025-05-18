"use client";

import React from "react";
import { createCollaborationStore } from "@/entities/collaboration";

export default function CollaborationNewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const step = createCollaborationStore((s) => s.step);

  const isGrayBackground = step === "method" || step === "people";
  const bgColorClass = isGrayBackground ? "bg-gray-200" : "bg-white";

  return <div className={`h-screen ${bgColorClass}`}>{children}</div>;
}

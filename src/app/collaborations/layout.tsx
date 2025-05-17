"use client";

import React from "react";
import Navbar from "@/widgets/navbar/ui/Navbar";
import { usePathname } from "next/navigation";

export default function CollaborationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isNewPage = pathname.startsWith("/collaborations/new");
  const isApplyPage =
    pathname.includes("/collaborations/") && pathname.includes("/apply");

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <div className="flex-1 overflow-auto pb-16">{children}</div>
      {!isNewPage && !isApplyPage && (
        <div className="fixed bottom-0 left-0 right-0 z-40">
          <Navbar />
        </div>
      )}
    </div>
  );
}

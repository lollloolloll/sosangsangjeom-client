"use client";

import React from "react";
import Navbar from "@/widgets/navbar/ui/Navbar";

export default function MapLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen bg-gray-200">
      <div className="flex-1 overflow-auto pb-16">{children}</div>
      <div className="fixed bottom-0 left-0 right-0 z-40">
        <Navbar
          onNavItemClick={(navItem) => console.log(navItem)}
          badgeData={{}}
          selectedItem="지도"
        />
      </div>
    </div>
  );
}

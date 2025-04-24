"use client";

import React from "react";
import Navbar from "@/widgets/navbar/ui/Navbar";

export default function MapLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col h-screen bg-gray-200">
      <div className="flex-1 overflow-auto">{children}</div>
      <div className="sticky bottom-0 z-40">
        <Navbar
          onNavItemClick={(navItem) => console.log(navItem)}
          badgeData={{}}
          selectedItem="지도"
        />
      </div>
    </div>
  );
}

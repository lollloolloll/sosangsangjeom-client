"use client";

import NavItem from "@/shared/ui/NavItem";
import { useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";

const navItems = [
  { label: "홈", href: "/home" },
  { label: "지도", href: "/map" },
  { label: "패키지", href: "/collaborations" },
  { label: "알림", href: "/notifications" },
  { label: "MY", href: "/mypage" },
] as const;

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  const handleItemClick = useCallback(
    (navItem: (typeof navItems)[number]) => {
      if (pathname !== navItem.href) {
        router.push(navItem.href);
      }
    },
    [pathname, router]
  );

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 flex justify-center"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="w-full max-w-none md:max-w-[420px] border-t border-gray-300 bg-gray-100 flex items-center justify-between px-4">
        {navItems.map((item) => {
          const isSelected = pathname.startsWith(item.href);

          return (
            <NavItem
              key={item.label}
              label={item.label}
              isSelected={isSelected}
              onClick={() => handleItemClick(item)}
            />
          );
        })}
      </div>
    </div>
  );
}

import NavItem from "@/shared/ui/NavItem";
import { useCallback, useState } from "react";

interface INavbarProps<T extends typeof navItems[number]> {
  onNavItemClick: (navItem: T | undefined) => void;
  badgeData: Record<string, { type: "dot" | "number"; count: number }> | undefined;
}

const navItems = ["홈", "지도", "텍스트", "알림", "MY"] as const;

export default function Navbar<T extends (typeof navItems)[number]>({ 
  onNavItemClick, 
  badgeData 
}: INavbarProps<T>) {
  const [selectedNavItem, setSelectedNavItem] = useState<T | undefined>(navItems[0] as T); // 선택된 navItem

  const handleItemClick = useCallback(
    (navItem: T) => {
      setSelectedNavItem((prevSelectedNavItem) => 
        prevSelectedNavItem === navItem ? undefined : navItem
      );
      onNavItemClick(selectedNavItem === navItem ? undefined : navItem);
    },
    [onNavItemClick, selectedNavItem]
  );

  return (
    <div className="flex items-center justify-center w-full border-t border-gray-300">
      {
        navItems.map((item) => (
          <NavItem
            key={item}
            label={item} 
            isSelected={selectedNavItem === item}
            badgeType={badgeData?.[item]?.type}
            badgeCount={badgeData?.[item]?.count}
            onClick={() => handleItemClick(item as T)}
          />
        ))
      }
    </div>
  );
}

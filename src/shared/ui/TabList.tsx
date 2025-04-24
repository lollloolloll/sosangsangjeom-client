"use client";

import { useState } from "react";
import clsx from "clsx";

interface ITabListProps {
  tabs: string[];
  onChange?: (index: number) => void;
}

export default function TabList({ tabs, onChange }: ITabListProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleClick = (index: number) => {
    setSelectedIndex(index);
    onChange?.(index);
  };

  return (
    <div className="flex min-h-[2.625rem]">
      {tabs.map((tab, index) => {
        const isActive = selectedIndex === index;

        return (
          <button
            key={index}
            onClick={() => handleClick(index)}
            className={clsx(
              "flex-1 text-center border-b-2 text-body",
              isActive
                ? "text-gray-900 border-Chateau-Green-400 !font-semibold"
                : "text-gray-500 border-gray-300"
            )}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}

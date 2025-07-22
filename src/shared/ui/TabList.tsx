"use client";

import clsx from "clsx";

interface ITabListProps {
  tabs: string[];
  selected: number;
  onChange: (index: number) => void;
}

export default function TabList({ tabs, selected, onChange }: ITabListProps) {
  return (
    <div className="flex min-h-12">
      {tabs.map((tab, index) => {
        const isActive = selected === index;

        return (
          <button
            key={index}
            onClick={() => onChange(index)}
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

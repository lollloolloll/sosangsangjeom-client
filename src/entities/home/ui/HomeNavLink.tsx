"use client";

import ArrowIcon from "@icons/24/more.svg";

interface HomeNavLinkProps {
  leftText?: string;
  highlightText?: string;
  rightText?: string;
  onClick: () => void;
}

export default function HomeNavLink({
  leftText,
  highlightText,
  rightText,
  onClick,
}: HomeNavLinkProps) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between p-4 bg-white hover:bg-gray-200"
    >
      <div className="flex items-baseline flex-wrap gap-x-1 text-title font-bold text-gray-900">
        {leftText && <span>{leftText}</span>}
        {highlightText && (
          <span className="text-Chateau-Green-400">{highlightText}</span>
        )}
        {rightText && <span>{rightText}</span>}
      </div>
      <ArrowIcon />
    </button>
  );
}

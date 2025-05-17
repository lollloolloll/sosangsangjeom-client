import React from "react";

interface SignupTitleProps {
  title: string;
  subtitle?: string;
  description?: string;
}

export default function SignupTitle({
  title,
  subtitle,
  description,
}: SignupTitleProps) {
  return (
    <div className="flex flex-col py-6 gap-1">
      {subtitle && <p className="text-gray-900 text-title-l">{subtitle}</p>}
      <p className="text-gray-900 text-title-l font-bold">{title}</p>
      {description && (
        <p className="text-callout text-gray-500 pt-2">{description}</p>
      )}
    </div>
  );
}

import React from "react";

interface PostTitleProps {
  title: string;
  createdAt: string;
}

export default function PostTitle({ title, createdAt }: PostTitleProps) {
  const formattedDate = new Date(createdAt).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="px-4 pt-4 pb-3 bg-white">
      <h1 className="text-lg font-bold text-gray-900 leading-tight mb-2">
        {title}
      </h1>
      <p className="text-xs text-gray-500">{formattedDate}</p>
    </div>
  );
}

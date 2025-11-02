import React from "react";

interface PostTitleProps {
  title: string;
  createdAt: string;
}

export default function PostTitle({ title, createdAt }: PostTitleProps) {
  const date = new Date(createdAt);
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");
  const formattedDate = `${year}.${month}.${day}`;

  return (
    <div className="px-2 pt-4 pb-3 bg-white">
      <div className="text-title-l font-bold text-gray-900 mb-4">
        {title}
      </div>
      <p className="text-subheadline text-gray-500">{formattedDate}</p>
    </div>
  );
}

import React from "react";

interface IAlertBoxProps {
  title: string;
  body: string;
  category: string;
  isUnread: boolean;
  timeAgo: string;
}

export default function AlertBox({
  title,
  body,
  category,
  isUnread,
  timeAgo,
}: IAlertBoxProps) {
  let alertBoxStyle: string;

  if (isUnread) {
    alertBoxStyle = "bg-Chateau-Green-100 border-gray-300";
  } else {
    alertBoxStyle = "bg-white border-gray-300";
  }
  return (
    <div
      className={`p-4 w-full border rounded-lg flex flex-col gap-2 ${alertBoxStyle}`}
    >
      <div className="flex justify-between items-center">
        <span className="text-callout font-bold text-Chateau-Green-400">
          {category}
        </span>
        <span className="text-callout text-gray-500">{timeAgo}</span>
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="text-headline font-normal text-gray-900">{title}</h3>
        <p className="text-callout text-gray-700">{body}</p>
      </div>
    </div>
  );
}

interface IBadgeProps {
  type: "dot" | "number";
  count?: number;
  position: string;
}

export default function Badge({ type, count, position }: IBadgeProps) {
  const displayCount = (count ?? 0) > 99 ? "99+" : count

  const BadgeStyles = type === "dot"
    ? "w-1 h-1 rounded-full"
    : count && count < 10
      ? "w-4 h-4 flex items-center justify-center rounded-full text-caption-1 text-white"
      : "h-4 px-1 rounded-full text-caption-1 text-white";
  
  return (
    <span
      className={`absolute ${position} flex items-center justify-center bg-red-600 ${BadgeStyles}`}>
      {type === "number" && displayCount}
    </span>
  );
}

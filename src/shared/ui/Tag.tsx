interface ITagProps {
  children: string;
  variant: "default" | "emphasized";
  color: "gray" | "green" | "red";
}

export default function Tag({children, variant, color}: ITagProps) {
  const colorStyles: Record<string, string> = {
    gray: "bg-gray-200 text-gray-800",
    green: "bg-green-25 text-green-100",
    red: "bg-pink-10 text-pink-100",
  };

  const emphasizedStyles: Record<string, string> = {
    gray: "bg-gray-400 text-gray-800",
    green: "bg-green-50 text-green-100",
    red: "bg-pink-25 text-pink-100",
  };

  return (
    <div
      className={`inline-flex h-[1.25rem] px-[0.75rem] justify-center items-center gap-[0.125rem] flex-shrink-0 rounded-full text-subheadline ${
        variant === "emphasized" ? emphasizedStyles[color] : colorStyles[color]
      }`}
    >
      {children}
    </div>
  )
}
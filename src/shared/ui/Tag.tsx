import clsx from "clsx";

interface ITagProps {
  children: string;
  variant: "default" | "emphasized";
  color: "gray" | "green" | "red";
}

export default function Tag({ children, variant, color }: ITagProps) {
  const baseColorMap = {
    gray: "bg-gray-200 text-gray-600",
    green: "bg-Chateau-Green-50 text-Chateau-Green-400",
    red: "bg-Wild-Watermelon-100 text-Wild-Watermelon-500",
  };

  const emphasizedColorMap = {
    gray: "bg-gray-400 text-gray-600",
    green: "bg-Chateau-Green-300 text-Chateau-Green-700",
    red: "bg-Wild-Watermelon-300 text-Wild-Watermelon-800",
  };

  const colorStyles = clsx(
    variant === "emphasized" ? emphasizedColorMap[color] : baseColorMap[color],
    variant === "emphasized" && "font-bold"
  );

  return (
    <div
      className={clsx(
        "max-w-fit inline-flex h-5 px-2 justify-center items-center flex-shrink-0 rounded-[0.25rem] text-footnote",
        colorStyles
      )}
    >
      {children}
    </div>
  );
}

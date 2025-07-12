import Image, { StaticImageData } from "next/image";
import Main1 from "@images/main-1.png";
import Main2 from "@images/main-2.png";
import Main3 from "@images/main-3.png";
import Main4 from "@images/main-4.png";
import Main5 from "@images/main-5.png";

interface IHomeCategoryMenuProps {
  label: "전체 협업" | "함께 제작" | "함께 할인" | "공동구매" | "공간공유";
  onClick: () => void;
}

const textToIcon: Record<IHomeCategoryMenuProps["label"], StaticImageData> = {
  "전체 협업": Main1,
  "함께 제작": Main2,
  "함께 할인": Main3,
  공동구매: Main4,
  공간공유: Main5,
};

export default function HomeCategoryMenu({
  label,
  onClick,
}: IHomeCategoryMenuProps) {
  const Icon = textToIcon[label];

  return (
    <button
      className="flex flex-col w-full items-center justify-center gap-3 py-4 px-1 text-callout font-bold text-gray-700
         hover:bg-gray-200"
      onClick={onClick}
    >
      <Image
        src={Icon}
        alt={label}
        width={64}
        height={64}
        className="mx-auto"
      />
      {label}
    </button>
  );
}

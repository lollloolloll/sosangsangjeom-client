import Image, { StaticImageData } from "next/image";
import Main2 from "@icons/main-2.png";
import Main3 from "@icons/main-3.png";
import Main4 from "@icons/main-4.png";
import Main5 from "@icons/main-5.png";
import MethodDetailOptionSelector from "./MethodDetailOptionSelector";

export interface IMethodMenu {
  label: "함께 제작" | "함께 할인" | "공동 구매" | "공간 공유";
}

interface ICollaborationMethodItemProps {
  method: IMethodMenu;
  isSelected: boolean;
  onClick: React.MouseEventHandler<HTMLDivElement>;
  selectedDetailOption?: string;
  onSelectDetailOption?: (value: string) => void;
}

// 아이콘 매핑
const textToIcon: Record<IMethodMenu["label"], StaticImageData> = {
  "함께 제작": Main2,
  "함께 할인": Main3,
  "공동 구매": Main4,
  "공간 공유": Main5,
};

// 설명 매핑
const textToDescription: Record<IMethodMenu["label"], string> = {
  "함께 제작": "특별한 상품 혹은 이벤트 등을 함께 만들어요.",
  "함께 할인": "함께 할인하면 더 많은 손님이 찾아와요.",
  "공동 구매": "함께 구매하면 더 저렴하게 살 수 있어요.",
  "공간 공유": "빈 시간 혹은 사용하지 않는 공간을 쉐어해요.",
};

export default function CollaborationMethodItem({
  method,
  isSelected,
  onClick,
  selectedDetailOption,
  onSelectDetailOption,
}: ICollaborationMethodItemProps) {
  const Icon = textToIcon[method.label];
  const description = textToDescription[method.label];

  const borderStyles = isSelected
    ? "border-Chateau-Green-400"
    : "border-gray-100";

  return (
    <>
      {method.label === "함께 제작" ? (
        <div
          className={`flex flex-col p-4 gap-4 bg-gray-100 rounded-lg  border-[2px] ${borderStyles}`}
        >
          <div className="w-full flex items-center gap-3" onClick={onClick}>
            <Image
              src={Icon}
              alt={method.label}
              width={48}
              height={48}
              className="mx-auto"
            />
            <div className="w-full flex flex-col gap-1">
              <p className="text-headline font-bold">{method.label}</p>
              <p className="text-callout text-gray-700">{description}</p>
            </div>
          </div>
          <MethodDetailOptionSelector
            selected={selectedDetailOption ?? ""}
            onSelect={onSelectDetailOption ?? (() => {})}
          ></MethodDetailOptionSelector>
        </div>
      ) : (
        <div
          className={`min-h-24 w-full flex items-center p-4 gap-3 bg-gray-100 rounded-lg  border-[2px] ${borderStyles}`}
          onClick={onClick}
        >
          <Image
            src={Icon}
            alt={method.label}
            width={48}
            height={48}
            className="mx-auto"
          />
          <div className="w-full flex flex-col gap-1">
            <p className="text-headline font-bold">{method.label}</p>
            <p className="text-callout text-gray-700">{description}</p>
          </div>
        </div>
      )}
    </>
  );
}

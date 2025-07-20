import Image, { StaticImageData } from "next/image";
import Main2 from "@images/main-2.png";
import Main3 from "@images/main-3.png";
import Main4 from "@images/main-4.png";
import Main5 from "@images/main-5.png";
import MethodDetailOptionSelector, {
  IMethodDetailData,
} from "./MethodDetailOptionSelector";

interface ICollaborationMethodItemProps {
  typeValue: string;
  description: string | null;
  isSelected: boolean;
  onClick: React.MouseEventHandler<HTMLDivElement>;

  category?: IMethodDetailData[];
  selectedCategoryId?: number;
  onSelectCategory?: (id: number) => void;
}

// 아이콘 매핑
const textToIcon: Record<string, StaticImageData> = {
  "함께 제작": Main2,
  "함께 할인": Main3,
  "공동 구매": Main4,
  "공간 공유": Main5,
};

export default function CollaborationMethodItem({
  typeValue,
  description,
  category,
  isSelected,
  onClick,
  selectedCategoryId,
  onSelectCategory,
}: ICollaborationMethodItemProps) {
  const Icon = textToIcon[typeValue];

  const borderStyles = isSelected
    ? "border-Chateau-Green-400"
    : "border-gray-100";

  return (
    <>
      {typeValue === "함께 제작" ? (
        <div
          className={`flex flex-col p-4 gap-4 bg-gray-100 rounded-lg  border-[2px] ${borderStyles}`}
        >
          <div className="w-full flex items-center gap-3" onClick={onClick}>
            <Image
              src={Icon}
              alt={typeValue}
              width={48}
              height={48}
              className="mx-auto"
            />
            <div className="w-full flex flex-col gap-1">
              <p className="text-headline font-bold">{typeValue}</p>
              <p className="text-callout text-gray-700">{description}</p>
            </div>
          </div>
          <MethodDetailOptionSelector
            category={category}
            selectId={selectedCategoryId ?? 0}
            onClick={onSelectCategory ?? (() => {})}
          ></MethodDetailOptionSelector>
        </div>
      ) : (
        <div
          className={`min-h-24 w-full flex items-center p-4 gap-3 bg-gray-100 rounded-lg  border-[2px] ${borderStyles}`}
          onClick={onClick}
        >
          <Image
            src={Icon}
            alt={typeValue}
            width={48}
            height={48}
            className="mx-auto"
          />
          <div className="w-full flex flex-col gap-1">
            <p className="text-headline font-bold">{typeValue}</p>
            <p className="text-callout text-gray-700">{description}</p>
          </div>
        </div>
      )}
    </>
  );
}

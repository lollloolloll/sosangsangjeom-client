import Image from "next/image";
import MethodDetailOptionSelector, {
  IMethodDetailData,
} from "./MethodDetailOptionSelector";

interface ICollaborationMethodItemProps {
  typeValue: string;
  description: string | null;
  isSelected: boolean;
  onClick: React.MouseEventHandler<HTMLDivElement>;
  iconUrl: string | null;

  category?: IMethodDetailData[];
  selectedCategoryId?: number;
  onSelectCategory?: (id: number) => void;
}

export default function CollaborationMethodItem({
  typeValue,
  description,
  category,
  isSelected,
  onClick,
  iconUrl,
  selectedCategoryId,
  onSelectCategory,
}: ICollaborationMethodItemProps) {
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
              src={iconUrl ? iconUrl : ""}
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
            src={iconUrl ? iconUrl : ""}
            alt={typeValue}
            width={48}
            height={48}
            className="mx-auto"
          />
          <div className="w-full flex flex-col gap-1">
            <p className="text-headline font-bold">{typeValue}</p>
            <p className="text-callout text-gray-700">
              {description
                ?.replace(/\\n/g, "\n")
                ?.split("\n")
                ?.map((line, idx) => (
                  <span key={idx}>
                    {line}
                    <br />
                  </span>
                )) ?? description}
            </p>
          </div>
        </div>
      )}
    </>
  );
}

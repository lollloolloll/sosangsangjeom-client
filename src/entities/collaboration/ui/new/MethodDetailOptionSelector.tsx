export interface IMethodDetailData {
  id: number;
  value: string;
}
interface MethodDetailOptionSelectorProps {
  category?: IMethodDetailData[];
  selectId: number;
  onClick: (id: number) => void;
}

export default function MethodDetailOptionSelector({
  category,
  selectId,
  onClick,
}: MethodDetailOptionSelectorProps) {
  return (
    <div className="grid grid-cols-3 gap-1">
      {category?.map((item) => {
        const isSelected = selectId === item.id;

        return (
          <button
            key={item.id}
            className={`h-10 p-2 rounded-[0.25rem] text-center border 
              ${
                isSelected
                  ? "bg-Chateau-Green-400 text-gray-100 text-body font-bold"
                  : "bg-gray-100 text-gray-700 border-gray-300 text-callout"
              }
            `}
            onClick={() => onClick(item.id)}
          >
            {item.value}
          </button>
        );
      })}
    </div>
  );
}

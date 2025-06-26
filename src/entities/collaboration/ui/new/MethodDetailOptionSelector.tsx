interface MethodDetailOptionSelectorProps {
  selected: string;
  onSelect: (value: string) => void;
}

const options = ["장기 판매", "단기 판매", "이벤트", "전시", "기타", "-"];

export default function MethodDetailOptionSelector({
  selected,
  onSelect,
}: MethodDetailOptionSelectorProps) {
  return (
    <div className="grid grid-cols-3 gap-1">
      {options.map((option) => {
        const isSelected = selected === option;

        return (
          <button
            key={option}
            className={`h-10 p-2 rounded-[0.25rem] text-center border 
              ${
                isSelected
                  ? "bg-Chateau-Green-400 text-gray-100 text-body font-bold"
                  : "bg-gray-100 text-gray-700 border-gray-300 text-callout"
              }
            `}
            onClick={() => onSelect(option)}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

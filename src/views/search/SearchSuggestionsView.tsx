interface Props {
  keyword: string;
  suggestions: string[];
  onSelect: (value: string) => void;
}

export default function SearchSuggestionsView({
  keyword,
  suggestions,
  onSelect,
}: Props) {
  if (!keyword) return null;

  return (
    <ul className="px-4 py-3 gap-[0.125rem] bg-gray-100">
      {suggestions.map((item, idx) => {
        const parts = item.split(new RegExp(`(${keyword})`, "gi"));

        return (
          <li
            key={idx}
            onClick={() => onSelect(item)}
            className="gap-1 py-[0.4rem] text-body text-gray-700 bg-gray-100 cursor-pointer"
          >
            {parts.map((part, i) =>
              part.toLowerCase() === keyword.toLowerCase() ? (
                <span key={i} className="text-Chateau-Green-400 font-bold">
                  {part}
                </span>
              ) : (
                <span key={i}>{part}</span>
              )
            )}
          </li>
        );
      })}
    </ul>
  );
}

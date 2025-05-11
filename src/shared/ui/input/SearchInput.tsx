import SearchIcon from "@icons/20/search.svg";

interface ISearchInputProps {
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>;
  isGray?: boolean;
}

export default function SearchInput({
  value,
  onChange,
  onKeyDown,
  isGray = false,
  placeholder,
}: ISearchInputProps) {
  const bgColor = isGray ? "bg-gray-200" : "bg-gray-100";

  return (
    <div
      className={`w-full flex items-center px-3 py-3 gap-2 rounded-lg ${bgColor}`}
    >
      {!isGray && <SearchIcon />}
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        className="w-full bg-transparent outline-none font-pretendard text-body text-gray-800 placeholder:!text-gray-700"
      />
    </div>
  );
}

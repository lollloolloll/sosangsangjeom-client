import SearchIcon from "@icons/20/search.svg";

interface ISearchInputProps {
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
}

export default function SearchInput({ value, onChange, placeholder }: ISearchInputProps) {
  return (
    <div className="w-full flex items-center px-6 py-3 gap-2 bg-gray-100  rounded-lg">
      <SearchIcon />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent outline-none text-body text-gray-800 placeholder-gray-700"
      />
    </div>
  );
}

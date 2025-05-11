interface ITextAreaFieldProps {
  label: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  maxLength?: number;
  isError?: boolean;
  errorMessage?: string;
}

export default function TextAreaField({
  label,
  value,
  placeholder,
  onChange,
  maxLength = 100,
  isError = false,
  errorMessage,
}: ITextAreaFieldProps) {
  const borderColor = isError ? "border-[#BD2C0F]" : "border-gray-400";

  return (
    <div>
      <label className="text-body text-gray-500">{label}</label>
      <div className="w-full mt-2">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          maxLength={maxLength}
          className={`w-full h-36 p-4 resize-none rounded-[0.375rem] border ${borderColor} bg-white outline-none font-pretendard text-body placeholder:text-gray-700`}
        />
        <div className="flex flex-row justify-between items-center text-footnote mt-1 text-gray-500">
          {isError && errorMessage && (
            <p className="px-1 text-[#BD2C0F] ">{errorMessage}</p>
          )}
          {value.length}/{maxLength}
        </div>
      </div>
    </div>
  );
}

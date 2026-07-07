import Arrow from "@icons/20/arrow_right.svg";
import Checkbox from "@/shared/ui/Checkbox";

interface TermsCheckboxProps {
  children: string;
  isChecked: boolean;
  onChange: () => void;
  onClick: () => void;
}

export default function TermsCheckbox({
  children,
  isChecked,
  onChange,
  onClick,
}: TermsCheckboxProps) {
  return (
    <div className="w-full flex items-center justify-between">
      <label className="max-w-[13.125rem] flex items-center gap-3 text-gray-700 text-callout break-keep whitespace-pre-line">
        <Checkbox isChecked={isChecked} onChange={onChange} />
        {children}
      </label>
      <Arrow onClick={onClick} />
    </div>
  );
}

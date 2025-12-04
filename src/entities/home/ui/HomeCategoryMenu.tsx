import Image from "next/image";

interface IHomeCategoryMenuProps {
  label: string;
  icon?: React.ElementType;
  iconUrl?: string | null;
  onClick: () => void;
}

export default function HomeCategoryMenu({
  label,
  icon: Icon,
  iconUrl,
  onClick,
}: IHomeCategoryMenuProps) {
  return (
    <button
      className="flex flex-col w-full items-center justify-center gap-3 py-4 px-1 text-callout font-bold text-gray-700"
      onClick={onClick}
    >
      <div className="w-16 h-16 relative">
        {Icon && (
          <Icon
            className="absolute top-[70%] left-[70%] -translate-x-1/2 -translate-y-1/2 w-full h-full text-gray-600"
            width={64}
            height={64}
          />
        )}
        {iconUrl && !Icon && (
          <Image
            src={iconUrl}
            alt={label}
            width={64}
            height={64}
            className="w-16 h-16 object-contain"
          />
        )}
      </div>
      {label}
    </button>
  );
}

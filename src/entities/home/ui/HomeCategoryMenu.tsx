import Image from "next/image";

interface IHomeCategoryMenuProps {
  label: string;
  iconUrl?: string | null;
  onClick: () => void;
}

export default function HomeCategoryMenu({
  label,
  iconUrl,
  onClick,
}: IHomeCategoryMenuProps) {
  return (
    <button
      className="flex flex-col w-full items-center justify-center gap-3 py-4 px-1 text-callout font-bold text-gray-700
         hover:bg-gray-200"
      onClick={onClick}
    >
      {iconUrl && (
        <Image
          src={iconUrl}
          alt={label}
          width={64}
          height={64}
          className="mx-auto"
        />
      )}
      {label}
    </button>
  );
}

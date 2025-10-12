import Write from "@icons/20/write.svg";

interface IFabButtonProps {
  onClick: React.MouseEventHandler<HTMLButtonElement>;
}

export default function FabButton({ onClick }: IFabButtonProps) {
  return (
    <button
      className="flex items-center justify-center bg-Chateau-Green-500 text-gray-100 p-4 rounded-full"
      onClick={onClick}
    >
      <Write />
    </button>
  );
}

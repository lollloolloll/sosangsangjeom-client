import Plus from "@icons/button_fab.svg"

interface IFabButtonProps {
  onClick: React.MouseEventHandler<HTMLButtonElement>;
}

export default function FabButton({onClick}: IFabButtonProps) {

  return (
    <button
      className="flex items-center justify-center bg-Chateau-Green-400 text-gray-100 p-4 gap-1 rounded-full text-button-l"
      onClick={onClick}
    >
      <Plus />
    </button>
  );
}

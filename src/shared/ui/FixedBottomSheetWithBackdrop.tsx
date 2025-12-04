import FixedBottomSheet from "./FixedBottomSheet";

interface IFixedBottomSheetWithBackdropProps {
  title: string;
  children: React.ReactNode;
  leftButtonLabel: string;
  rightButtonLabel: string;
  onLeftClick: () => void;
  onRightClick: () => void;
  onClose?: () => void;
}
export default function FixedBottomSheetWithBackdrop({
  title,
  children,
  leftButtonLabel,
  rightButtonLabel,
  onLeftClick,
  onRightClick,
  onClose,
}: IFixedBottomSheetWithBackdropProps) {
  return (
    <div className="fixed inset-0 z-50 flex justify-center">
      <div className="relative w-full h-full md:max-w-[360px]">
        <div className="absolute inset-0 bg-black/50" onClick={onClose} />
        <FixedBottomSheet
          title={title}
          leftButtonLabel={leftButtonLabel}
          rightButtonLabel={rightButtonLabel}
          onLeftClick={onLeftClick}
          onRightClick={onRightClick}
        >
          {children}
        </FixedBottomSheet>
      </div>
    </div>
  );
}

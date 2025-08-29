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
      {/* 백드롭 - 전체 화면 */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* 모달 컨테이너 - 부모 레이아웃 제약 적용 */}
      <div className="relative w-full md:max-w-[420px]">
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

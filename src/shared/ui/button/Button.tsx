import clsx from "clsx";
import { cva } from "class-variance-authority";
import Checkbox from "../Checkbox";

interface IButtonProps {
  children: string;
  variant: "primary" | "secondary" | "icon" | "check" | "default";
  onClick: React.MouseEventHandler<HTMLButtonElement>;

  className?: string;
  isDisabled?: boolean;
  size?: "sm" | "md" | "lg"; // primary, secondary, default variant에서만 사용
  isRounded?: boolean; // primary, secondary, default variant에서만 사용
  icon?: React.ElementType; // icon variant에서만 사용
  iconPosition?: "left" | "right"; // icon variant에서만 사용
  isSelected?: boolean; // icon variant에서만 사용
  isChecked?: boolean; // check variant에서만 사용
  isSignupStep?: boolean; // check variant에서만 사용
}

export default function Button({
  children,
  variant,
  onClick,
  className,
  isDisabled = false,
  size,
  isRounded = false,
  icon: Icon,
  iconPosition,
  isSelected = false,
  isChecked = false,
  isSignupStep = false,
}: IButtonProps) {
  const buttonStyles = cva("flex items-center whitespace-nowrap", {
    variants: {
      variant: {
        primary:
          "w-full justify-center rounded-lg bg-Chateau-Green-400 text-gray-100 hover:bg-Chateau-Green-300",
        secondary:
          "w-full justify-center rounded-lg bg-Chateau-Green-200 text-Chateau-Green-400 hover:bg-Chateau-Green-300 hover:text-gray-100",
        default:
          "w-full justify-center bg-gray-100 rounded-lg border border-Chateau-Green-400 text-Chateau-Green-400 hover:bg-gray-200",
        icon: "h-12 justify-center gap-2 px-3 py-2 rounded-lg text-button-m bg-gray-300 text-gray-900",
        check:
          "w-full h-12 min-h-[3.5rem] gap-3 p-4 rounded-lg text-button-m bg-gray-100 text-gray-700 border border-Chateau-Green-400",
      },
      size: {
        sm: "text-button-s h-[2.125rem] px-4 py-2",
        md: "text-button-m h-[2.6875rem] px-6 py-3",
        lg: "text-button-l h-[3.375rem] px-8 py-4",
      },

      isRounded: {
        true: "",
        false: "",
      },
      isDisabled: {
        true: "",
        false: "",
      },
      isSelected: {
        true: "",
        false: "",
      },
      isSignupStep: {
        true: "",
        false: "",
      },
    },

    compoundVariants: [
      {
        variant: "primary",
        isDisabled: true,
        className: "!bg-gray-300 !text-gray-700",
      },
      {
        variant: "primary",
        isRounded: true,
        className: "!rounded-full",
      },
      {
        variant: "secondary",
        isDisabled: true,
        className: "!border-gray-300 !text-gray-500",
      },
      {
        variant: "secondary",
        isRounded: true,
        className: "!rounded-full",
      },
      {
        variant: "default",
        isDisabled: true,
        className: "!bg-gray-200 !text-gray-500 !border-gray-300",
      },
      {
        variant: "default",
        isRounded: true,
        className: "!rounded-full",
      },
      {
        variant: "icon",
        isDisabled: true,
        className: "!bg-gray-200 !text-gray-500",
      },
      {
        variant: "icon",
        isSelected: true,
        className: "!bg-green-10 !text-Chateau-Green-400",
      },
      {
        variant: "check",
        isDisabled: true,
        className: "!bg-gray-200 !text-gray-500 !border-gray-300",
      },
      {
        variant: "check",
        isSignupStep: true,
        className:
          "!bg-gray-300 !text-gray-900 !border-gray-300 !min-h-12 !p-3",
      },
    ],
  });

  return (
    <button
      className={clsx(
        buttonStyles({
          variant,
          size,
          isRounded,
          isDisabled,
          isSelected,
          isSignupStep,
        }),
        className
      )}
      onClick={onClick}
      disabled={isDisabled}
    >
      {variant === "check" && (
        <Checkbox isChecked={isChecked} isDisabled={isDisabled} />
      )}
      {variant === "icon" && iconPosition === "left" && Icon && <Icon />}
      {children}
      {variant === "icon" && iconPosition === "right" && Icon && <Icon />}
    </button>
  );
}

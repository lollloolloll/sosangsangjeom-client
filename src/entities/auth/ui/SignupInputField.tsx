"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import Delete from "@icons/20/delete.svg";

import {
  StepStoreField,
  StepOwnerField,
  getOwnerErrorMessage,
  getStoreErrorMessage,
  signupStore,
  validateOwnerField,
  validateStoreField,
} from "@/entities/auth";

interface Props {
  field: StepStoreField | StepOwnerField;
  value: string;
  isCurrent: boolean;
  touched: boolean;
  onTouched: () => void;
  onBlur?: () => void;
  onClick?: () => void;
  readOnly?: boolean;
  inputRef?: React.Ref<HTMLInputElement>;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
}

const isOwnerField = (
  field: StepStoreField | StepOwnerField
): field is StepOwnerField => field.key === "name" || field.key === "phone";

export default function SignupInputField({
  field,
  value,
  isCurrent,
  touched,
  onTouched,
  onBlur,
  onClick,
  readOnly,
  inputRef,
  onKeyDown,
  inputProps,
}: Props) {
  const [isFocused, setIsFocused] = useState(false);
  const { updateField } = signupStore();

  const hasError =
    touched &&
    (isOwnerField(field)
      ? !validateOwnerField(field.key, value)
      : !validateStoreField(field.key, value));

  const errorMessage = touched
    ? isOwnerField(field)
      ? getOwnerErrorMessage(field.key, value)
      : getStoreErrorMessage(field.key, value)
    : "";

  const showFloatingLabel =
    (typeof value === "string" && value.trim().length > 0) ||
    (typeof value === "number" && !Number.isNaN(value));

  const handleBlur = () => {
    setIsFocused(false);
    if (isCurrent) {
      onTouched();
      onBlur?.();
    }
  };

  const labelStyles = clsx(
    "absolute transition-all duration-200 text-body",
    {
      "text-Wild-Watermelon-500": hasError,
      "text-gray-500": !hasError,
    },
    {
      "top-[-1.5rem] opacity-100": showFloatingLabel,
      "top-3 opacity-0": !showFloatingLabel,
    }
  );

  const inputStyles = clsx(
    "w-full min-h-12 py-2 px-1 bg-transparent text-title border-b focus:outline-none",
    {
      "border-Wild-Watermelon-500 focus:border-red-500": hasError,
      "border-gray-400 focus:border-b-[1.5px] focus:border-green-500":
        !hasError,
    }
  );

  // 내부 기본 처리: 외부 onKeyDown 먼저 호출 → 막히지 않았으면 Enter 기본동작만 억제(텍스트 입력 시)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(e); // 부모에서 전달한 로직 실행 (e.preventDefault/stopPropagation 가능)
    if (e.defaultPrevented) return;

    if (e.key === "Enter") {
      // 기본 제출/줄바꿈 방지만 로컬에서 수행 (부모가 막지 않았다면)
      e.preventDefault();
    }
  };

  return (
    <motion.div
      key={field.key}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="relative w-full">
        <label className={labelStyles}>{field.label}</label>
        <div className="relative">
          <input
            ref={inputRef}
            type={field.type}
            value={value ?? ""}
            placeholder={field.placeholder}
            onFocus={() => setIsFocused(true)}
            onBlur={handleBlur}
            onChange={(e) => updateField(field.key, e.target.value)}
            onKeyDown={handleKeyDown}
            onClick={onClick}
            readOnly={readOnly}
            {...inputProps}
            className={inputStyles}
          />
          {String(value).length > 0 && isFocused && (
            <Delete
              className="w-6 h-6 absolute right-1 top-1/2 cursor-pointer -translate-y-1/2"
              onMouseDown={(e: React.MouseEvent) => {
                e.preventDefault();
                updateField(field.key, "");
              }}
              onTouchStart={(e: React.MouseEvent) => {
                e.preventDefault();
                updateField(field.key, "");
              }}
              role="button"
              aria-label={`${field.label} 지우기`}
              tabIndex={0}
            />
          )}
        </div>
        {hasError && errorMessage && (
          <p className="mt-1 px-1 text-footnote text-Wild-Watermelon-500">
            {errorMessage}
          </p>
        )}
      </div>
    </motion.div>
  );
}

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
  useSignupStore,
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
}

const isOwnerField = (
  field: StepStoreField | StepOwnerField
): field is StepOwnerField =>
  field.key === "name" || field.key === "phone" || field.key === "code";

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
}: Props) {
  const [isFocused, setIsFocused] = useState(false);
  const { updateField } = useSignupStore();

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
    "absolute left-1 transition-all duration-200 text-body",
    {
      "text-[#BD2C0F]": hasError,
      "text-gray-500": !hasError,
    },
    {
      "top-[-0.75rem] opacity-100": showFloatingLabel,
      "top-3 opacity-0": !showFloatingLabel,
    }
  );

  const inputStyles = clsx(
    "w-full min-h-12 px-1 pt-4 bg-transparent text-title border-b focus:outline-none",
    {
      "border-[#BD2C0F] focus:border-red-500": hasError,
      "border-gray-400 focus:border-b-[1.5px] focus:border-green-500":
        !hasError,
    }
  );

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
            onKeyDown={(e) => {
              if (e.key === "Enter") e.preventDefault();
            }}
            onClick={onClick}
            readOnly={readOnly}
            className={inputStyles}
          />
          {String(value).length > 0 && isFocused && (
            <Delete
              className="w-6 h-6 absolute right-1 top-1/2 cursor-pointer -translate-y-1/2"
              onClick={() => updateField(field.key, "")}
            />
          )}
        </div>
        {hasError && errorMessage && (
          <p className="mt-1 px-1 text-footnote text-[#BD2C0F]">
            {errorMessage}
          </p>
        )}
      </div>
    </motion.div>
  );
}

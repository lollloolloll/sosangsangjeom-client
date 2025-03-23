"use client";

import { motion } from "framer-motion";
import { StepField, getErrorMessage, useSignupStore, validateField  } from "@/entities/auth";
import InputField from "@/shared/ui/InputField";

interface Props {
  field: StepField;
  value: string | number;
  isCurrent: boolean;
  touched: boolean;
  onTouched: () => void;
  onBlur?: () => void;
  inputRef?: React.Ref<HTMLInputElement>;
}

export default function SignupInputField({
  field,
  value,
  isCurrent,
  touched,
  onTouched,
  onBlur,
  inputRef,
}: Props) {
  const hasError = touched && !validateField(field.key, value);
  const errorMessage = touched ? getErrorMessage(field.key, value) : "";

  const { updateField } = useSignupStore();

  return (
    <motion.div
      key={field.key}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <InputField
        floatingLabel={true}
        type={field.type}
        label={field.label}
        placeholder={field.placeholder}
        value={typeof value === "number" ? value.toString() : value ?? ""}
        onChange={(val) => {
          updateField(field.key, val);
        }}
        
        onBlur={
          isCurrent
            ? () => {
                onTouched();
                onBlur?.();
              }
            : undefined
        }
        inputRef={inputRef}
        isError={hasError}
        errorMessage={errorMessage}
      />
    </motion.div>
  );
}

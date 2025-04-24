"use client";

import { motion } from "framer-motion";
import {
  StepStoreField,
  StepOwnerField,
  getOwnerErrorMessage,
  getStoreErrorMessage,
  useSignupStore,
  validateOwnerField,
  validateStoreField,
} from "@/entities/auth";
import { InputField } from "@/shared";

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
): field is StepOwnerField => {
  return field.key === "name" || field.key === "phone" || field.key === "code";
};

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
        value={typeof value === "number" ? value : value ?? ""}
        onChange={(val) => {
          updateField(field.key, val);
        }}
        onClick={onClick}
        onBlur={
          isCurrent
            ? () => {
                onTouched();
                onBlur?.();
              }
            : undefined
        }
        readOnly={readOnly}
        inputRef={inputRef}
        isError={hasError}
        errorMessage={errorMessage}
      />
    </motion.div>
  );
}

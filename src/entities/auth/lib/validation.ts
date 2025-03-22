import { z } from "zod";

// Zod 스키마 정의
export const SignUpSchema = z.object({
  name: z
    .string()
    .min(1, { message: "이름을 입력해주세요." })
    .regex(/^[a-zA-Zㄱ-ㅎ가-힣]+$/, {
      message: "이름은 문자만 입력할 수 있습니다.",
    }),
  phone: z
    .string()
    .regex(/^01[0-9]{8,9}$/, "휴대폰 번호 형식이 올바르지 않습니다."),
  code: z
    .string()
    .min(6, { message: "6자리 숫자를 입력해주세요."})
    .refine((val) => !Number.isNaN(val), {
      message: "유효한 인증번호를 입력해주세요.",
  }),
});

export type FieldValues = z.infer<typeof SignUpSchema>;

// 특정 필드 유효성 검사 함수
export const validateField = <K extends keyof FieldValues>(
  key: K,
  value: FieldValues[K]
): boolean => {
  try {
    SignUpSchema.pick({ [key]: true } as Record<keyof typeof SignUpSchema.shape, true>).parse({ [key]: value });
    return true;
  } catch {
    return false;
  }
};

// 특정 필드의 첫 번째 에러 메시지 반환
export const getErrorMessage = <K extends keyof FieldValues>(
  key: K,
  value: FieldValues[K]
): string => {
  try {
    SignUpSchema.pick({ [key]: true } as any).parse({ [key]: value });
    return "";
  } catch (e: any) {
    return e.errors?.[0]?.message || "유효하지 않은 입력입니다.";
  }
};
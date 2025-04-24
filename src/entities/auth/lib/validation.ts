import { z } from "zod";

// 사장님 정보 입력 스키마
export const OwnerInfoSchema = z.object({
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
    .min(6, { message: "6자리 숫자를 입력해주세요." })
    .refine((val) => !Number.isNaN(val), {
      message: "유효한 인증번호를 입력해주세요.",
    }),
});

export type OwnerFieldValues = z.infer<typeof OwnerInfoSchema>;

// 특정 필드 유효성 검사 함수
export const validateOwnerField = <K extends keyof OwnerFieldValues>(
  key: K,
  value: OwnerFieldValues[K]
): boolean => {
  try {
    OwnerInfoSchema.pick({ [key]: true } as Record<
      keyof typeof OwnerInfoSchema.shape,
      true
    >).parse({ [key]: value });
    return true;
  } catch {
    return false;
  }
};

// 특정 필드의 첫 번째 에러 메시지 반환
export const getOwnerErrorMessage = <K extends keyof OwnerFieldValues>(
  key: K,
  value: OwnerFieldValues[K]
): string => {
  try {
    OwnerInfoSchema.pick({ [key]: true } as Record<
      keyof typeof OwnerInfoSchema.shape,
      true
    >).parse({ [key]: value });
    return "";
  } catch (e: any) {
    return e.errors?.[0]?.message || "유효하지 않은 입력입니다.";
  }
};

// 사장님 가게 정보 입력 스키마
export const StoreInfoSchema = z.object({
  storeName: z
    .string()
    .min(1, { message: "가게 이름을 입력해주세요." })
    .max(30, { message: "가게 이름은 30자 이내로 입력해주세요." }),

  address: z.string().min(1, { message: "주소를 입력해주세요." }),

  detailAddress: z
    .string()
    .min(2, { message: "상세 주소를 2자 이상 입력해주세요." }),
});

export type StoreFieldValues = z.infer<typeof StoreInfoSchema>;

export const validateStoreField = <K extends keyof StoreFieldValues>(
  key: K,
  value: StoreFieldValues[K]
): boolean => {
  try {
    StoreInfoSchema.pick({ [key]: true } as Record<
      keyof typeof StoreInfoSchema.shape,
      true
    >).parse({ [key]: value });
    return true;
  } catch {
    return false;
  }
};

export const getStoreErrorMessage = <K extends keyof StoreFieldValues>(
  key: K,
  value: StoreFieldValues[K]
): string => {
  try {
    StoreInfoSchema.pick({ [key]: true } as Record<
      keyof typeof StoreInfoSchema.shape,
      true
    >).parse({ [key]: value });
    return "";
  } catch (e: any) {
    return e.errors?.[0]?.message || "유효하지 않은 입력입니다.";
  }
};

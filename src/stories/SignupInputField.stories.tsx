import type { Meta, StoryObj } from "@storybook/nextjs";
import { fn } from "storybook/test";
import SignupInputField from "@/entities/auth/ui/SignupInputField";
import { stepOwnerFields } from "@/entities/auth";

const meta: Meta<typeof SignupInputField> = {
  title: "Auth/SignupInputField",
  component: SignupInputField,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
회원가입 단계별 입력 필드 컴포넌트입니다.

- framer-motion을 사용한 애니메이션 효과가 적용되어 있습니다.
- 포커스, 값 존재 여부에 따라 라벨이 동적으로 움직입니다.
- 입력 값 유효성 검사를 내장하고 있으며, 에러 상태를 표시합니다.
- Zustand 스토어(signupStore)와 연동하여 상태를 관리하므로, Storybook에서는 시각적 UI 확인을 중심으로 합니다.

\`\`\`tsx
<SignupInputField
  field={stepOwnerFields[0]}
  value="김소상"
  isCurrent={true}
  touched={false}
  onTouched={handleTouched}
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    field: {
      control: "object",
      description: "입력 필드 설정 객체",
    },
    value: {
      control: "text",
      description: "현재 입력값",
    },
    isCurrent: {
      control: "boolean",
      description: "현재 활성화된 필드인지 여부",
    },
    touched: {
      control: "boolean",
      description: "사용자가 필드를 건드렸는지 여부",
    },
    onTouched: {
      action: "touched",
      description: "필드가 터치되었을 때 호출되는 핸들러",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    field: stepOwnerFields[0], // name
    value: "",
    isCurrent: true,
    touched: false,
    onTouched: fn(),
  },
};

export const NameFieldFilled: Story = {
  args: {
    field: stepOwnerFields[0], // name
    value: "김소상",
    isCurrent: true,
    touched: true,
    onTouched: fn(),
  },
};

export const NameFieldError: Story = {
  args: {
    field: stepOwnerFields[0], // name
    value: "김소상123", // Invalid value
    isCurrent: true,
    touched: true,
    onTouched: fn(),
  },
};

export const PhoneField: Story = {
  args: {
    field: stepOwnerFields[1], // phone
    value: "",
    isCurrent: true,
    touched: false,
    onTouched: fn(),
  },
};

export const PhoneFieldError: Story = {
  args: {
    field: stepOwnerFields[1], // phone
    value: "010-1234-5678", // Invalid format
    isCurrent: true,
    touched: true,
    onTouched: fn(),
  },
};

export const InactiveField: Story = {
  args: {
    field: stepOwnerFields[0], // name
    value: "김소상",
    isCurrent: false,
    touched: true,
    onTouched: fn(),
  },
};

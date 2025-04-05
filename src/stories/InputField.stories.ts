import type { Meta, StoryObj } from "@storybook/react";
import InputField from "@/shared/ui/InputField";
import { fn } from "@storybook/test";

const meta = {
  title: "Input/InputField",
  component: InputField,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
InputField는 텍스트 입력을 위한 공통 컴포넌트입니다.

- \`label\`은 input 위에 위치하며, \`floatingLabel\` 옵션을 통해 부드럽게 떠오르는 라벨로 설정할 수 있습니다.
- 입력 중 \`value\`가 있을 경우 삭제 아이콘(x)이 표시되어 클릭 시 값을 지웁니다.
- \`isError\`가 true일 경우 빨간색 테두리와 \`errorMessage\`가 함께 표시됩니다.
- 일반 텍스트 외에도 \`password\`, \`email\`, \`number\` 타입도 지원합니다.

\`\`\`tsx
<InputField
  label="이메일"
  value={email}
  placeholder="이메일을 입력해주세요"
  type="text"
  floatingLabel
  onChange={handleChange}
/>
\`\`\`
        `.trim(),
      },
    },
  },
  argTypes: {
    label: {
      control: "text",
      description: "입력 필드 상단 라벨 텍스트",
    },
    placeholder: {
      control: "text",
      description: "입력 필드 placeholder 텍스트",
    },
    value: {
      control: "text",
      description: "현재 입력 값",
    },
    type: {
      control: "radio",
      options: ["text", "number", "email", "password"],
      description: "input 요소의 타입",
    },
    floatingLabel: {
      control: "boolean",
      description: "플로팅 라벨 사용 여부",
    },
    isError: {
      control: "boolean",
      description: "에러 상태 여부",
    },
    errorMessage: {
      control: "text",
      description: "에러 상태일 때 표시할 메시지",
    },
    onChange: {
      action: "changed",
      description: "입력 값 변경 시 호출되는 콜백",
    },
    onBlur: {
      action: "blurred",
      description: "blur 이벤트 발생 시 호출",
    },
  },
} satisfies Meta<typeof InputField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "이메일",
    value: "",
    placeholder: "이메일을 입력해주세요",
    type: "text",
    onChange: fn(),
    floatingLabel: true,
  },
};

export const WithError: Story = {
  args: {
    label: "이메일",
    value: "invalid-email",
    placeholder: "이메일을 입력해주세요",
    type: "text",
    onChange: fn(),
    floatingLabel: true,
    isError: true,
    errorMessage: "유효한 이메일을 입력해주세요",
  },
};

export const PasswordField: Story = {
  args: {
    label: "비밀번호",
    value: "",
    placeholder: "비밀번호를 입력해주세요",
    type: "password",
    onChange: fn(),
    floatingLabel: true,
  },
};

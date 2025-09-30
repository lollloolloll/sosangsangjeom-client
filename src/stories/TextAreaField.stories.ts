import { TextAreaField } from "@/shared";
import type { Meta, StoryObj } from "@storybook/nextjs";
import { fn } from "storybook/test";

const meta = {
  title: "Input/TextAreaField",
  component: TextAreaField,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
TextArea는 여러 줄의 텍스트를 입력할 수 있는 필드입니다.

- 최대 글자 수는 \`maxLength\`로 설정할 수 있습니다.
- 실시간으로 현재 입력 길이를 보여줍니다.
- 에러 상태, 비활성 상태를 지원합니다.
        `.trim(),
      },
    },
  },
  argTypes: {
    label: {
      control: "text",
      description: "입력 필드 상단 라벨 텍스트",
    },
    value: {
      control: "text",
      description: "입력된 텍스트 값",
    },
    placeholder: {
      control: "text",
      description: "플레이스홀더 텍스트",
    },
    maxLength: {
      control: "number",
      description: "최대 입력 길이",
    },
    onChange: {
      action: "changed",
      description: "값 변경 이벤트 핸들러",
    },
    isError: {
      control: "boolean",
      description: "에러 상태",
    },
    errorMessage: {
      control: "text",
      description: "에러 상태일 때 표시할 메시지",
    },
  },
} satisfies Meta<typeof TextAreaField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "상세 내용",
    value: "",
    placeholder: "상세 내용을 입력하세요",
    maxLength: 100,
    onChange: fn(),
    isError: false,
    errorMessage: "에러메시지 입니다",
  },
};

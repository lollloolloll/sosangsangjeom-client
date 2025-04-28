import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { DateInputField } from "@/shared";

const meta = {
  title: "Input/DateInputField",
  component: DateInputField,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
DateInputField는 날짜 입력을 위한 컴포넌트입니다.

- 기본적으로 \`YYYY.MM.DD\` 형식으로 날짜를 입력합니다.
- 캘린더 아이콘과 함께 텍스트 입력 필드를 제공합니다.
- 에러 상태를 표현할 수 있는 \`isError\`와 \`errorMessage\` 속성을 지원합니다.
- 필드를 클릭하면 달력(DatePicker)을 열 수 있도록 연결합니다.
        `.trim(),
      },
    },
  },
  argTypes: {
    type: {
      control: { type: "radio" },
      options: ["start", "end"],
      description: "날짜 입력 필드 타입 (start: 시작일, end: 종료일)",
    },
    label: {
      control: "text",
      description: "입력 필드 상단 라벨 텍스트",
    },
    placeholder: {
      control: "text",
      description: "플레이스홀더 텍스트",
    },
    value: {
      control: "object",
      description: "입력된 날짜 범위 (from/to 객체)",
    },
    onOpen: {
      action: "onOpen",
      description: "input 클릭 시 호출되는 함수",
    },
    isError: {
      control: "boolean",
      description: "에러 상태 여부",
    },
    errorMessage: {
      control: "text",
      description: "에러 메시지 텍스트",
    },
  },
} satisfies Meta<typeof DateInputField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    type: "start",
    label: "시작일",
    placeholder: "YYYY.MM.DD",
    value: { from: undefined, to: undefined },
    onOpen: fn(),
    isError: false,
    errorMessage: "",
  },
};

export const ErrorState: Story = {
  args: {
    type: "end",
    label: "종료일",
    placeholder: "YYYY.MM.DD",
    value: { from: undefined, to: undefined },
    onOpen: fn(),
    isError: true,
    errorMessage: "필수 입력 항목입니다.",
  },
};

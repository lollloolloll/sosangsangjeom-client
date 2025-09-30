import type { Meta, StoryObj } from "@storybook/nextjs";
import { fn } from "storybook/test";
import SingleDatePicker from "@/shared/ui/SingleDatePicker";
import { useState } from "react";

const meta: Meta<typeof SingleDatePicker> = {
  title: "Shared/SingleDatePicker",
  component: SingleDatePicker,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
단일 날짜를 선택할 수 있는 달력 컴포넌트입니다.

- 
react-day-picker
를 기반으로 커스텀 스타일이 적용되었습니다.
- '취소'와 '선택' 버튼으로 선택을 완료하거나 취소할 수 있습니다.


\`\`\`tsx
const [date, setDate] = useState<Date | undefined>(new Date());

<SingleDatePicker
  value={date}
  onChange={setDate}
  onCancel={() => console.log("cancelled")}
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    value: {
      control: "date",
      description: "선택된 날짜",
    },
    onChange: {
      action: "changed",
      description: "날짜 선택 완료 시 호출되는 콜백",
    },
    onCancel: {
      action: "cancelled",
      description: "취소 버튼 클릭 시 호출되는 콜백",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [value, setValue] = useState<Date | undefined>(undefined);
    return (
      <SingleDatePicker value={value} onChange={setValue} onCancel={fn()} />
    );
  },
  args: {},
};

export const PreSelected: Story = {
  render: () => {
    const [value, setValue] = useState<Date | undefined>(new Date());
    return (
      <SingleDatePicker value={value} onChange={setValue} onCancel={fn()} />
    );
  },
  args: {},
};

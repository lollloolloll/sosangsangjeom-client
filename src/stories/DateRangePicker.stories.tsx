import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import DateRangePicker from "@/shared/ui/DateRangePicker";
import { useState } from "react";

const meta: Meta<typeof DateRangePicker> = {
  title: "Shared/DateRangePicker",
  component: DateRangePicker,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
날짜 범위를 선택할 수 있는 달력 컴포넌트입니다.

- 
- 시작일과 종료일을 선택할 수 있으며, 선택된 범위는 강조 표시됩니다.
- '취소'와 '선택' 버튼으로 선택을 완료하거나 취소할 수 있습니다.


const [range, setRange] = useState({ from: undefined, to: undefined });

<DateRangePicker
  value={range}
  onChange={setRange}
  onCancel={() => console.log("cancelled")}
/>

        `,
      },
    },
  },
  argTypes: {
    value: {
      control: "object",
      description: "선택된 날짜 범위 ({ from, to })",
    },
    onChange: {
      action: "changed",
      description: "날짜 범위 선택 완료 시 호출되는 콜백",
    },
    onCancel: {
      action: "cancelled",
      description: "취소 버튼 클릭 시 호출되는 콜백",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const today = new Date();
const nextWeek = new Date();
nextWeek.setDate(today.getDate() + 7);

export const Default: Story = {
  render: () => {
    const [value, setValue] = useState<{ from: Date | undefined; to: Date | undefined }>({
      from: undefined,
      to: undefined,
    });
    return <DateRangePicker value={value} onChange={setValue} onCancel={fn()} />; 
  },
  args: {},
};

export const PreSelected: Story = {
  render: () => {
    const [value, setValue] = useState<{ from: Date | undefined; to: Date | undefined }>({
      from: today,
      to: nextWeek,
    });
    return <DateRangePicker value={value} onChange={setValue} onCancel={fn()} />; 
  },
  args: {},
};

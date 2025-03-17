import Checkbox from "@/shared/ui/Checkbox";
import { Meta, StoryObj } from "@storybook/react";

const meta = {
  title: "Checkbox/Checkbox",
  component: Checkbox,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    isChecked: { control: "boolean", description: "체크 상태 (on/off)" },
    isDisabled: { control: "boolean", description: "비활성화 여부" },
    onChange: { action: "changed", description: "체크 상태 변경 이벤트" },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    isChecked: false,
    isDisabled: false,
  },
};

export const Checked: Story = {
  args: {
    isChecked: true,
    isDisabled: false,
  },
};

export const Disabled: Story = {
  args: {
    isChecked: false,
    isDisabled: true,
  },
};

export const DisabledChecked: Story = {
  args: {
    isChecked: true,
    isDisabled: true,
  },
};

import { Meta, StoryObj } from "@storybook/react";
import Badge from "@/shared/ui/Badge";

const meta = {
  title: "Badge/Badge",
  component: Badge,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    type: { control: "radio", options: ["dot", "number"] },
    count: { control: "number", description: "알림 개수" },
    position: { control: "text", description: "뱃지 위치" },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    type: "dot",
    position: "",
  },
};

export const Number: Story = {
  args: {
    type: "number",
    count: 4,
    position: "",
  },
};

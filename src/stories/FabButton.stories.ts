import FabButton from "@/shared/ui/button/FabButton";
import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";

const meta = {
  title: "Button/FabButton",
  component: FabButton,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    onClick: { action: "clicked", description: "클릭 이벤트" },
  },
} satisfies Meta<typeof FabButton>;

export default meta;
type Story = StoryObj<typeof FabButton>;

export const Default: Story = {
  args: {
    onClick: fn(),
  },
};

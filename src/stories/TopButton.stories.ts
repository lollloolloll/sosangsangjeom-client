import TopButton from "@/shared/ui/button/TopButton";
import type { Meta, StoryObj } from "@storybook/react";

const meta = {
  title: "Button/TopButton",
  component: TopButton,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof TopButton>;

export default meta;
type Story = StoryObj<typeof TopButton>;

export const Default: Story = {
  args: {},
};

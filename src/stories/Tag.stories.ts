import { Meta, StoryObj } from "@storybook/react";
import Tag from "@/shared/ui/Tag";

const meta = {
  title: "Tag/Tag",
  component: Tag,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    children: { control: "text", description: "태그 내부 텍스트" },
    variant: { control: "radio", options: ["default", "emphasized"] },
    color: { control: "radio", options: ["gray", "green", "red"] },
  },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "소상공인",
    variant: "default",
    color: "green",
  },
};

export const Emphasized: Story = {
  args: {
    children: "소상공인",
    variant: "emphasized",
    color: "red",
  },
};

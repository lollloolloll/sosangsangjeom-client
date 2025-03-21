import Avatar from "@/shared/ui/Avatar";
import { Meta, StoryObj } from "@storybook/react";

const meta = {
  title: "Avatar/Avatar",
  component: Avatar,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    type: { control: { type: "radio" }, options: ["shop", "user"], description: "아바타 유형"},
    size: { control: "radio", options: ["sm", "md", "lg"], description: "아바타 사이즈" },
    isSelected: { control: "boolean", description: "아바타 선택 여부" },
  }, 
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof Avatar>;

export const UserLarge: Story = {
  args: {
    type: "user",
    size: "lg",
    isSelected: true,
  },
};

export const UserMedium: Story = {
  args: {
    type: "user",
    size: "md",
    isSelected: false,
  },
};

export const UserSmall: Story = {
  args: {
    type: "user",
    size: "sm",
    isSelected: false,
  },
};

export const ShopLarge: Story = {
  args: {
    type: "shop",
    size: "lg",
    isSelected: true,
  },
};

export const ShopMedium: Story = {
  args: {
    type: "shop",
    size: "md",
    isSelected: false,
  },
};

export const ShopSmall: Story = {
  args: {
    type: "shop",
    size: "sm",
    isSelected: false,
  },
};

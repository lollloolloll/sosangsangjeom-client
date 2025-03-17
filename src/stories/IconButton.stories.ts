import { fn } from '@storybook/test';
import { Meta, StoryObj } from "@storybook/react";
import IconButton from "@/shared/ui/button/IconButton";

import Home from "@icons/gnb/home.svg"

const meta = {
  title: "Button/IconButton",
  component: IconButton,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    icon: { control: "text", description: "아이콘" },
    onClick: { action: "clicked", description: "아이콘 클릭 이벤트"},
    isSelected: { control: "boolean", description: "아이콘 선택 여부" },
    badgeType: { control: "radio", options: ["dot", "number"], description: "뱃지 타입" },
    badgeCount: { control: "number", description: "알림 개수" },
  },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    icon: Home,
    onClick: fn(),
    isSelected: false,
  },
};

export const IsSelected: Story = {
  args: {
    icon: Home,
    onClick: fn(),
    isSelected: true,
  },
};

export const DotBadge: Story = {
  args: {
    icon: Home,
    onClick: fn(),
    isSelected: false,
    badgeType: "dot",
  },
};

export const NumberBadge: Story = {
  args: {
    icon: Home,
    onClick: fn(),
    isSelected: false,
    badgeType: "number",
    badgeCount: 9,
  },
};


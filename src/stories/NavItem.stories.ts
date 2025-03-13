import { fn } from '@storybook/test';
import { Meta, StoryObj } from "@storybook/react";
import NavItem from "@/shared/ui/NavItem";

const meta = {
  title: "Navigation/NavItem",
  component: NavItem,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    label: { control: "radio", options: ["홈", "지도", "텍스트", "알림", "MY"], description: "네비게이션 아이템 텍스트" },
    onClick: { action: "clicked", description: "네비게이션 아이템 클릭 이벤트"},
    isSelected: { control: "boolean", description: "네비게이션 아이템 선택 여부" },
    badgeType: { control: "radio", options: ["dot", "number"], description: "뱃지 타입" },
    badgeCount: { control: "number", description: "알림 개수" },
  },
} satisfies Meta<typeof NavItem>;

export default meta; 
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "홈",
    onClick: fn(),
    isSelected: false, 
  },
};

export const IsSelected: Story = {
  args: {
    label: "텍스트",
    onClick: fn(),
    isSelected: true,
  },
};

export const DotBadge: Story = {
  args: {
    label: "알림",
    isSelected: false,
    onClick: fn(),
    badgeType: "dot",
  },
};

export const NumberBadge: Story = {
  args: {
    label: "알림",
    isSelected: false,
    onClick: fn(),
    badgeType: "number",
    badgeCount: 100,
  },
};

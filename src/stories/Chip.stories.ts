import { fn } from '@storybook/test';
import { Meta, StoryObj } from "@storybook/react";
import Chip from "@/shared/ui/Chip";

const meta = {
  title: "Chip/Chip",
  component: Chip,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    children: { control: "text", description: "칩 내부 텍스트" },
    isSelected: { control: "boolean", description: "칩 선택 여부" },
    dropdown: { control: "boolean", description: "드롭다운 화살표 여부" },
    onClick: { action: "clicked", description: "칩 클릭 이벤트"},
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "협업추천상점",
    isSelected: false,
    dropdown: false,
    onClick: fn(),
  },
};

export const IsSelected: Story = {
  args: {
    children: "인기상점",
    isSelected: true,
    dropdown: false,
    onClick: fn(),
  },
};

export const Dropdown: Story = {
  args: {
    children: "정렬",
    isSelected: false,
    dropdown: true,
    onClick: fn(),
  },
};

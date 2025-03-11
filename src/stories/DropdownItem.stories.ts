import { Meta, StoryObj } from "@storybook/react";
import DropdownItem from "@/shared/ui/DropdownItem";
import { fn } from "@storybook/test";

const meta = {
  title: "Chip/DropdownItem",
  component: DropdownItem,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    children: { control: "text", description: "드롭다운 아이템 텍스트" },
    isSelected: { control: "boolean", description: "드롭다운 아이템 선택 여부" },
    onClick: { action: "clicked", description: "드롭다운 아이템 클릭 이벤트" },
  },
} satisfies Meta<typeof DropdownItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "최신순",
    isSelected: false,
    onClick: fn(),
  },
};

export const IsSelected: Story = {
  args: {
    children: "인기순",
    isSelected: true,
    onClick: fn(),
  },
};

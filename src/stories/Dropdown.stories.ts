import { Meta, StoryObj } from "@storybook/react";
import Dropdown from "@/shared/ui/Dropdown";
import { fn } from "@storybook/test";

const meta = {
  title: "Chip/Dropdown",
  component: Dropdown,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    dropdownList: { control: "object", description: "드롭다운 리스트" },
    onDropdownItemClick: { action: "clicked", description: "드롭다운 아이템 클릭 이벤트" },
    selectedItem: { control: "text", description: "선택된 드롭다운 아이템" },
    isOpen: { control: "boolean", description: "드롭다운 열림 여부" },
    onClose: { action: "closed", description: "드롭다운이 닫힐 때 실행" },
  },
} satisfies Meta<typeof Dropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    dropdownList: ["최신순", "인기순", "마감임박순"],
    onDropdownItemClick: fn(),
    selectedItem: "인기순",
    isOpen: true,
    onClose: fn(),
  },
};
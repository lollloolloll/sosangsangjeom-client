import {  Meta, StoryObj } from "@storybook/react";
import ChipList from "@/widgets/chipList/ui/ChipList";
import { fn } from '@storybook/test';

const meta: Meta<typeof ChipList> = {
  title: "Chip/ChipList",
  component: ChipList,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-[360px] h-[40vh] overflow-x-auto">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    dropdown: { control: "object", description: "드롭다운 아이템 리스트" },
    chipList: { control: "object", description: "칩 리스트" },
    onChipClick: { action: "clicked", description: "칩 클릭 이벤트" },
    onDropdownItemClick: { action: "clicked", description: "드롭다운 클릭 이벤트" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    dropdown: ["최신순", "인기순", "마감임박순"],
    chipList: ["인기상점","협업오픈상점","협업추천상점"],
    onChipClick: fn(),
    onDropdownItemClick: fn(),
  },
};

export const NoDropdown: Story = {
  args: {
    chipList: ["인기상점","협업오픈상점","협업추천상점"],
    onChipClick: fn(),
  },
};

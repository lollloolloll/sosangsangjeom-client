import { fn } from '@storybook/test';
import { Meta, StoryObj } from '@storybook/react';
import Navbar from '@/widgets/navbar/ui/Navbar';

const meta = {
  title: "Navigation/Navbar",
  component: Navbar,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-[360px]">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    onNavItemClick: { action: "clicked", description: "네비게이션 클릭 이벤트"},
    badgeData: { control: "object", description: "네비게이션 아이템 뱃지 리스트" },
  },
} satisfies Meta<typeof Navbar>;

export default meta; 
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    onNavItemClick: fn(),
    badgeData: {
      "텍스트": { type: "dot", count: 0 },
      "알림": { type: "number", count: 20 },
    },
  },
};
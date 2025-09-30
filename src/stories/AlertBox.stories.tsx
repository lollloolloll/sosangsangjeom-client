import type { Meta, StoryObj } from "@storybook/nextjs";
import { AlertBox, NOTIFICATION_TAP_CATEGORY } from "@/entities/notification";

const meta = {
  title: "Alert/AlertBox",
  component: AlertBox,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    content: { control: "text" },
    category: { control: "text" },
    isUnread: { control: "boolean" },
    timeAgo: { control: "text" },
  },
} satisfies Meta<typeof AlertBox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Unread: Story = {
  args: {
    title: "공지",
    content: "소상상점이 오픈했습니다!",
    category: NOTIFICATION_TAP_CATEGORY.NOTICE,
    isUnread: true,
    timeAgo: "1일 전",
    onItemClick: () => {},
  },
};

export const Read: Story = {
  args: {
    title: "협업 제안",
    content: "새로운 협업 제안이 도착했어요.",
    category: NOTIFICATION_TAP_CATEGORY.TIP,
    isUnread: false,
    timeAgo: "3일 전",
    onItemClick: () => {},
  },
};

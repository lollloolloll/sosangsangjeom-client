import type { Meta, StoryObj } from '@storybook/react';
import { AlertBox, NOTIFICATION_CATEGORY } from '@/entities/notification';

const meta = {
  title: 'Alert/AlertBox',
  component: AlertBox,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
    body: { control: 'text' },
    category: { control: 'text' },
    isUnread: { control: 'boolean' },
    timeAgo: { control: 'text' },
  },
} satisfies Meta<typeof AlertBox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Unread: Story = {
  args: {
    title: '소상상점이 오픈했습니다!',
    body: '다양한 가게들의 협업을 도와드릴게요!',
    category: NOTIFICATION_CATEGORY.NOTIFICATION,
    isUnread: true,
    timeAgo: '1일 전',
  },
};

export const Read: Story = {
  args: {
    title: '새로운 협업 제안이 도착했어요.',
    body: '[강남 빵집]에서 새로운 협업을 제안했습니다.',
    category: NOTIFICATION_CATEGORY.HONEYTIP,
    isUnread: false,
    timeAgo: '3일 전',
  },
};

import type { Meta, StoryObj } from '@storybook/react';
import ChatRoomCollaboration from '../entities/chat/ui/ChatRoomCollaboration';
import { AGREEMENTS_PROGRESS_STATE } from '../entities/collaboration';

const meta = {
  title: 'Chat/ChatRoomCollaboration',
  component: ChatRoomCollaboration,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
    collaborationType: { control: 'object' },
    state: {
      control: 'select',
      options: Object.values(AGREEMENTS_PROGRESS_STATE),
    },
  },
} satisfies Meta<typeof ChatRoomCollaboration>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: '콜라보레이션 제목',
    description: '콜라보레이션에 대한 설명입니다. 이 설명은 카드 내부에 표시됩니다.',
    collaborationType: ['온라인', '오프라인'],
    state: AGREEMENTS_PROGRESS_STATE.RECRUITING,
  },
};

export const CompletedCollaboration: Story = {
  args: {
    title: '완료된 콜라보레이션',
    description: '이 콜라보레이션은 성공적으로 완료되었습니다.',
    collaborationType: ['제품 협찬'],
    state: AGREEMENTS_PROGRESS_STATE.COMPLETED,
  },
};

export const StartingCollaboration: Story = {
  args: {
    title: '진행 중인 콜라보레이션',
    description: '현재 진행 중인 콜라보레이션입니다.',
    collaborationType: ['공동 구매'],
    state: AGREEMENTS_PROGRESS_STATE.STARTING,
  },
};

import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import ChatRoomSidebar from "@/entities/chat/ui/ChatRoomSidebar";

const meta: Meta<typeof ChatRoomSidebar> = {
  title: "Chat/ChatRoomSidebar",
  component: ChatRoomSidebar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
채팅방의 상세 정보를 보여주는 사이드바 컴포넌트입니다.

- 채팅방 제목, 참여 인원, 참여자 목록, 나가기/알림 버튼을 표시합니다.
- isOpen 상태에 따라 화면 오른쪽에서 슬라이드되어 나타나거나 사라집니다.
- 배경(Overlay) 클릭 시 onClose가 호출됩니다.

\`\`\`tsx
<ChatRoomSidebar
  isOpen={true}
  onClose={handleClose}
  chatRoomTitle="디저트 콜라보 채팅방"
  participantCount={3}
  participantList={[...]} 
  currentUserId={1}
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    isOpen: {
      control: "boolean",
      description: "사이드바 열림/닫힘 상태",
    },
    onClose: {
      action: "closed",
      description: "사이드바를 닫을 때 호출되는 핸들러",
    },
    chatRoomTitle: {
      control: "text",
      description: "채팅방 제목",
    },
    participantCount: {
      control: "number",
      description: "총 참여자 수",
    },
    participantList: {
      control: "object",
      description: "참여자 정보 배열",
    },
    currentUserId: {
      control: "number",
      description: "현재 사용자의 ID ('나' 뱃지 표시에 사용)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleParticipants = [
  {
    userId: 1,
    name: "김사장",
    profileImageUrl: "https://placehold.co/42x42/E98478/FFFFFF/png",
  },
  {
    userId: 2,
    name: "박사장",
    profileImageUrl: "https://placehold.co/42x42/78E98A/FFFFFF/png",
  },
  {
    userId: 3,
    name: "최사장",
    profileImageUrl: undefined, // No image
  },
];

export const Default: Story = {
  args: {
    isOpen: true,
    onClose: fn(),
    chatRoomTitle: "디저트 콜라보 채팅방",
    participantCount: sampleParticipants.length,
    participantList: sampleParticipants,
    currentUserId: 1,
  },
};

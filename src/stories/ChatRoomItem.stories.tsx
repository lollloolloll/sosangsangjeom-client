import type { Meta, StoryObj } from "@storybook/react";
// import { fn } from "@storybook/test";
import ChatRoomItem from "@/entities/chatting/ui/ChatRoomItem";

const meta = {
  title: "Chatting/ChatRoomItem",
  component: ChatRoomItem,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
채팅방 리스트에서 사용하는 채팅방 아이템 컴포넌트입니다.

- 썸네일, 채팅방 제목, 최근 메시지, 시간, 읽지 않은 메시지 수, 입력 중 상태 등을 표시합니다.
- 클릭 시 채팅방으로 이동하는 등의 액션을 연결할 수 있습니다.

\`isTyping\`이 true면 "입력 중..."이 표시되고, \`unreadMessageCount\`가 0보다 크면 뱃지가 표시됩니다.

\`isRead\`에 따라 최근 메시지의 스타일이 달라집니다.

\`onClick\` 핸들러를 연결할 수 있습니다.

\`tsx
<ChatRoomItem
  thumbnailUrl="/images/sample.jpg"
  title="상점 채팅방"
  content="상점과의 대화"
  lastMessage="안녕하세요! 문의하신 상품 관련 답변드립니다."
  lastMessageTime="오후 2:30"
  unreadMessageCount={3}
  isRead={false}
  isTyping={false}
  onClick={onClick}
/>
\``.trim(),
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="px-4 bg-white">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    thumbnailUrl: {
      control: "text",
      description: "채팅방 썸네일 이미지 URL",
    },
    title: {
      control: "text",
      description: "채팅방 제목",
    },
    content: {
      control: "text",
      description: "채팅방 부가 설명 또는 안내 문구",
    },
    lastMessage: {
      control: "text",
      description: "가장 최근 메시지 내용",
    },
    lastMessageTime: {
      control: "text",
      description: "최근 메시지 시간 표시",
    },
    unreadMessageCount: {
      control: "number",
      description: "읽지 않은 메시지 개수",
    },
    isRead: {
      control: "boolean",
      description: "최근 메시지 읽음 여부",
    },
    isTyping: {
      control: "boolean",
      description: "상대방 입력 중 여부",
    },
  },
} satisfies Meta<typeof ChatRoomItem>;

export default meta;
type Story = StoryObj<typeof ChatRoomItem>;

export const Default: Story = {
  args: {
    thumbnailUrl: "https://placehold.co/100x100/png",
    title: "상점 채팅방",
    content: "상점과의 대화",
    lastMessage: "안녕하세요! 문의하신 상품 관련 답변드립니다.",
    lastMessageTime: "오후 2:30",
    unreadMessageCount: 3,
    isRead: false,
    isTyping: false,
  },
};

export const Typing: Story = {
  args: {
    thumbnailUrl: "https://placehold.co/100x100/png",
    title: "상점 채팅방",
    content: "상점과의 대화",
    lastMessage: "",
    lastMessageTime: "오후 2:31",
    unreadMessageCount: 0,
    isRead: true,
    isTyping: true,
  },
};

import type { Meta, StoryObj } from "@storybook/react";
import ChatRoomMemberItem from "@/entities/chat/ui/ChatRoomMemberItem";
import { fn } from "@storybook/test";

const meta = {
  title: "Entities/Chat/ChatRoomMemberItem",
  component: ChatRoomMemberItem,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    thumbnailUrl: {
      control: "text",
      description: "채팅방 썸네일 이미지 URL",
    },
    chatRoomName: {
      control: "text",
      description: "채팅방 이름 (혹은 상대방 이름)",
    },
    lastMessage: {
      control: "text",
      description: "마지막 메시지 내용",
    },
    lastMessageTime: {
      control: "text",
      description: "마지막 메시지 시간 (ISO 8601 형식의 문자열)",
    },
    unreadMessageCount: {
      control: "number",
      description: "읽지 않은 메시지 수",
    },
    onClick: {
      action: "clicked",
      description: "항목 클릭 시 실행될 함수",
    },
  },
} satisfies Meta<typeof ChatRoomMemberItem>;

export default meta;
type Story = StoryObj<typeof ChatRoomMemberItem>;

export const Default: Story = {
  args: {
    thumbnailUrl: "https://via.placeholder.com/48",
    chatRoomName: "소상상점",
    lastMessage: "안녕하세요! 커피콩 잘 받았습니다. 다음에도 잘 부탁드려요.",
    lastMessageTime: new Date().toISOString(), // 현재 시간으로 설정
    unreadMessageCount: 3,
    onClick: fn(),
  },
};

export const NoUnreadMessages: Story = {
  args: {
    ...Default.args,
    unreadMessageCount: 0,
  },
};

export const LongChatRoomName: Story = {
  args: {
    ...Default.args,
    chatRoomName: "아주아주 긴 채팅방 이름은 이렇게 처리됩니다 길게길게",
  },
};

export const LongLastMessage: Story = {
  args: {
    ...Default.args,
    lastMessage:
      "이것은 매우 긴 마지막 메시지입니다. 화면에 어떻게 표시될지 확인하기 위해 길게 작성했습니다. 스크롤이 생길 수도 있겠네요.",
  },
};

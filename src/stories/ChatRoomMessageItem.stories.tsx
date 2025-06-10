import type { Meta, StoryObj } from "@storybook/react";
import ChatRoomMessageItem from "@/entities/chat/ui/ChatRoomMessageItem";

const meta = {
  title: "Chat/ChatRoomMemberItem",
  component: ChatRoomMessageItem,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    thumbnailUrl: {
      control: "text",
      description: "채팅방 썸네일 이미지 URL",
    },
    senderName: {
      control: "text",
      description: "상대방 이름",
    },
    lastMessage: {
      control: "text",
      description: "마지막 메시지 내용",
    },
    lastMessageTime: {
      control: "text",
      description: "마지막 메시지 시간 (ISO 8601 형식의 문자열)",
    },
    readMemberCount: {
      control: "number",
      description: "채팅을 읽은 회원 수",
    },
    isMine: {
      control: "boolean",
      description: "내 메시지 여부",
    },
  },
} satisfies Meta<typeof ChatRoomMessageItem>;

export default meta;
type Story = StoryObj<typeof ChatRoomMessageItem>;

export const Default: Story = {
  args: {
    thumbnailUrl: "https://placehold.co/100x100/png",
    senderName: "소상상점",
    lastMessage: "안녕하세요! 커피콩 잘 받았습니다. 다음에도 잘 부탁드려요.",
    lastMessageTime: new Date().toISOString(), // 현재 시간으로 설정
    readMemberCount: 3,
    isMine: true,
  },
};

export const NoUnreadMessages: Story = {
  name: "내 메시지 (기본)",
  args: {
    ...Default.args,
    readMemberCount: 0,
  },
};

export const LongChatRoomName: Story = {
  name: "내 메시지 (긴 이름름)",
  args: {
    ...Default.args,
    senderName: "아주아주 긴 채팅방 이름은 이렇게 처리됩니다 길게길게",
  },
};

export const LongLastMessage: Story = {
  name: "내 메시지 (긴 메시지)",
  args: {
    ...Default.args,
    lastMessage:
      "이것은 매우 긴 마지막 메시지입니다. 화면에 어떻게 표시될지 확인하기 위해 길게 작성했습니다. 스크롤이 생길 수도 있겠네요.",
  },
};

export const OpponentMessage: Story = {
  name: "상대방 메시지 (기본)",
  args: {
    thumbnailUrl: "https://placehold.co/100x100/EFEFEF/333333?text=상대",
    senderName: "소상상점",
    lastMessage: "안녕하세요! 커피콩 잘 받았습니다. 다음에도 잘 부탁드려요.",
    lastMessageTime: new Date().toISOString(),
    readMemberCount: 3,
    isMine: false,
  },
};

export const OpponentWithLongMessage: Story = {
  name: "상대방 메시지 (긴 텍스트)",
  args: {
    ...OpponentMessage.args,
    lastMessage:
      "이것은 매우 긴 마지막 메시지입니다. 화면에 어떻게 표시될지 확인하기 위해 길게 작성했습니다. 여러 줄로 잘 나뉘어야 합니다. 이 메시지는 상대방이 보낸 것입니다.",
  },
};

export const OpponentWithNoAvatar: Story = {
  name: "상대방 메시지 (아바타 없음)",
  args: {
    ...OpponentMessage.args,
    thumbnailUrl: "",
  },
};

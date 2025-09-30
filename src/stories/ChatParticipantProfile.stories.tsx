import type { Meta, StoryObj } from "@storybook/nextjs";
import ChatParticipantProfile from "@/entities/chat/ui/ChatParticipantProfile";

const meta: Meta<typeof ChatParticipantProfile> = {
  title: "Chat/ChatParticipantProfile",
  component: ChatParticipantProfile,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
채팅방 참여자의 프로필을 표시하는 컴포넌트입니다.

- 이미지, 이름, 사이즈, '나' 여부를 표시할 수 있습니다.
- 이미지가 없을 경우 기본 아바타가 표시됩니다.
- 
isMine
이 true일 경우 '나' 뱃지가 표시됩니다.

\`\`\`tsx
<ChatParticipantProfile name="김소상" size="md" isMine />
<ChatParticipantProfile image="/path/to/image.jpg" name="박상점" size="lg" />
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    image: {
      control: "text",
      description: "프로필 이미지 URL",
    },
    name: {
      control: "text",
      description: "사용자 이름",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg", "chatSide"],
      description: "프로필 크기",
    },
    isMine: {
      control: "boolean",
      description: "자신인지 여부 (true일 경우 '나' 뱃지 표시)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    name: "김소상",
    size: "md",
    isMine: false,
  },
};

export const WithImage: Story = {
  args: {
    image: "https://placehold.co/80x80/png",
    name: "박상점",
    size: "lg",
    isMine: false,
  },
};

export const Mine: Story = {
  args: {
    name: "나",
    size: "md",
    isMine: true,
  },
};

export const ChatSideSize: Story = {
  args: {
    name: "동료",
    size: "chatSide",
    isMine: false,
  },
};

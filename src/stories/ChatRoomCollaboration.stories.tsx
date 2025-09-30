import type { Meta, StoryObj } from "@storybook/nextjs";
import ChatRoomCollaboration from "../entities/chat/ui/ChatRoomCollaboration";
import { AGREEMENTS_PROGRESS_STATE } from "../entities/collaboration";

const meta = {
  title: "Chat/ChatRoomCollaboration",
  component: ChatRoomCollaboration,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    collaborationType: { control: "object" },
    state: {
      control: "select",
      options: Object.values(AGREEMENTS_PROGRESS_STATE),
    },
  },
} satisfies Meta<typeof ChatRoomCollaboration>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    id: 0,
    title: "콜라보레이션 제목",
    description:
      "콜라보레이션에 대한 설명입니다. 이 설명은 카드 내부에 표시됩니다.",
    collaborationType: ["온라인", "오프라인"],
    state: AGREEMENTS_PROGRESS_STATE.RECRUITING,
  },
};

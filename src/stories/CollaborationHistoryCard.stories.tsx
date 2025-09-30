import type { Meta, StoryObj } from "@storybook/nextjs";
import { fn } from "storybook/test";
import CollaborationHistoryCard from "@/entities/collaboration/ui/CollaborationHistoryCard";

const meta: Meta<typeof CollaborationHistoryCard> = {
  title: "Collaboration/CollaborationHistoryCard",
  component: CollaborationHistoryCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
지난 협업 내역을 보여주는 카드 컴포넌트입니다.

- 썸네일 위에 제목과 참여자 수가 표시됩니다.
- 마이페이지 등에서 활용될 수 있습니다.

\`\`\`tsx
<CollaborationHistoryCard
  thumbnailUrl="/images/history.jpg"
  title="성공적으로 마친 콜라보"
  participantCount={15}
  onClick={handleClick}
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    thumbnailUrl: {
      control: "text",
      description: "썸네일 이미지 URL",
    },
    title: {
      control: "text",
      description: "협업 제목",
    },
    participantCount: {
      control: "number",
      description: "참여자 수",
    },
    onClick: {
      action: "clicked",
      description: "카드 클릭 이벤트 핸들러",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    thumbnailUrl: "https://placehold.co/160x160/png",
    title: "성공적으로 마친 콜라보",
    participantCount: 15,
    onClick: fn(),
  },
};

export const NoImage: Story = {
  args: {
    title: "이미지 없는 콜라보",
    participantCount: 8,
    onClick: fn(),
  },
};

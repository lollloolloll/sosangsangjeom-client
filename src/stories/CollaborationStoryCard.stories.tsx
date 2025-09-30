import type { Meta, StoryObj } from "@storybook/nextjs";
import { fn } from "storybook/test";
import CollaborationStoryCard from "@/entities/collaboration/ui/CollaborationStoryCard";

const meta: Meta<typeof CollaborationStoryCard> = {
  title: "Collaboration/CollaborationStoryCard",
  component: CollaborationStoryCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
인스타그램 스토리처럼 세로가 긴 형태의 협업 카드 컴포넌트입니다.

- 썸네일 위에 부제와 제목이 표시됩니다.
- 홈 화면 등에서 추천 협업을 보여줄 때 사용됩니다.

\`\`\`tsx
<CollaborationStoryCard
  thumbnailUrl="/images/story.jpg"
  subtitle="성수동 핫플"
  title="베이커리 & 카페 연합 할인전"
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
    subtitle: {
      control: "text",
      description: "부제목",
    },
    title: {
      control: "text",
      description: "메인 제목",
    },
    onClick: {
      action: "clicked",
      description: "카드 클릭 시 호출되는 핸들러",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    thumbnailUrl: "https://placehold.co/200x350/E98478/FFFFFF/png",
    subtitle: "성수동 핫플",
    title: "베이커리 & 카페 연합 할인전",
    onClick: fn(),
  },
};

export const LongTitle: Story = {
  args: {
    thumbnailUrl: "https://placehold.co/200x350/78E98A/FFFFFF/png",
    subtitle: "강남구 전체",
    title: "디저트 맛집들의 특별한 할인 이벤트와 콜라보레이션",
    onClick: fn(),
  },
};

export const ShortContent: Story = {
  args: {
    thumbnailUrl: "https://placehold.co/200x350/8478E9/FFFFFF/png",
    subtitle: "홍대",
    title: "카페 투어",
    onClick: fn(),
  },
};

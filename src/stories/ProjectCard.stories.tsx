import type { Meta, StoryObj } from "@storybook/react";
import ProjectCard from "@/entities/collaboration/ui/ProjectCard";
import { fn } from "@storybook/test";

const meta = {
  title: "Collaboration/ProjectCard",
  component: ProjectCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
지역 소상공인 간의 협업 정보를 카드 형태로 보여주는 컴포넌트입니다.

- 상점 썸네일, 참여 상점 썸네일, 상점 이름, 협업 제목, 설명, 카테고리, 참여자 수, 찜 버튼으로 구성됩니다.
- \`onLikeToggle\` 함수로 찜 상태를 변경할 수 있습니다.

\`\`\`tsx
<ProjectCard
  store_thumbnailUrl="/images/store.jpg"
  participant_thumbnailUrl="/images/partner.jpg"
  storename="감성카페"
  title="방학동 감성카페 × 꽃집 콜라보"
  description="커피 주문 시 드라이플라워 무료 제공"
  category="카페"
  liked={true}
  participant={12}
  onLikeToggle={handleLike}
/>
\`\`\`
        `.trim(),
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
    store_thumbnailUrls: {
      control: "text",
      description: "상점 썸네일 이미지 URL",
    },
    participant_thumbnailUrls: {
      control: "text",
      description: "참여 상점 썸네일 이미지 URL",
    },
    storename: {
      control: "text",
      description: "상점 이름",
    },
    title: {
      control: "text",
      description: "협업 제목",
    },
    description: {
      control: "text",
      description: "협업 상세 설명",
    },
    category: {
      control: "text",
      description: "협업 카테고리",
    },
    liked: {
      control: "boolean",
      description: "찜 상태 여부 (true일 때 강조 표시)",
    },
    participant: {
      control: { type: "number" },
      description: "참여한 소상공인 수",
    },
    onLikeToggle: {
      action: "clicked",
      description: "찜 버튼 클릭 시 호출되는 핸들러 함수",
    },
  },
} satisfies Meta<typeof ProjectCard>;

export default meta;

export const Default: StoryObj<typeof ProjectCard> = {
  args: {
    store_thumbnailUrls: [""],
    participant_thumbnailUrls: [""],
    storename: "감성카페",
    title: "방학동 감성카페 × 꽃집 콜라보",
    description: "커피 주문 시 드라이플라워 무료 제공",
    category: "카페",
    liked: true,
    participant: 12,
    onLikeToggle: fn(),
  },
};

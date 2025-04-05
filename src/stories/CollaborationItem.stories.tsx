import type { Meta, StoryObj } from "@storybook/react";
import CollaborationItem from "@/entities/collaboration/ui/CollaborationItem";
import { fn } from "@storybook/test";

const meta = {
  title: "Collaboration/CollaborationItem",
  component: CollaborationItem,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
지역 소상공인 간의 협업 정보를 카드 형태로 보여주는 컴포넌트입니다.

- 대표 썸네일, 협업 제목, 설명, 카테고리, 거리, 쿠폰 정보, 찜 버튼으로 구성됩니다.
- \`liked\` 값에 따라 하트 색상이 바뀌고, \`onLikeToggle\` 함수로 찜 상태를 변경할 수 있습니다.
- 텍스트는 최대 글자 수에 맞춰 \`truncate\` 처리되어 한 줄로 잘립니다.

\`\`\`tsx
<CollaborationItem
  thumbnailUrl="/images/sample.jpg"
  title="방학동 감성카페 × 꽃집 콜라보"
  description="커피 주문 시 드라이플라워 무료 제공"
  category="카페"
  distance="도보 3분"
  coupon="음료 1+1 쿠폰"
  liked={true}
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
    thumbnailUrl: {
      control: "text",
      description: "대표 이미지 URL",
    },
    title: {
      control: "text",
      description: "협업 제목 (최대 24자 권장)",
    },
    description: {
      control: "text",
      description: "협업 설명 (최대 35자 권장)",
    },
    category: {
      control: "text",
      description: "대표 상점 카테고리",
    },
    distance: {
      control: "text",
      description: "사용자 위치로부터의 거리",
    },
    coupon: {
      control: "text",
      description: "협업 혜택 또는 쿠폰 안내",
    },
    liked: {
      control: "boolean",
      description: "찜 상태 여부 (하트 색상 변경)",
    },
    onLikeToggle: {
      action: "clicked",
      description: "찜 버튼 클릭 시 호출되는 핸들러",
    },
  },
} satisfies Meta<typeof CollaborationItem>;

export default meta;
type Story = StoryObj<typeof CollaborationItem>;

export const Default: Story = {
  args: {
    thumbnailUrl: "",
    title: "살롱 드 송파: 아트 앤 크래프트 마켓",
    description: "감성 로컬 아트 작품을 만나는 전시 팝업관",
    category: "팝업",
    distance: "도보 5분",
    coupon: "선착순 50명 엽서 증정",
    liked: true,
    onLikeToggle: fn(),
  },
};

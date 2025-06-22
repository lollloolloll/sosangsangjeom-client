import { DetailedCollaborationItem } from "@/entities/collaboration";
import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";

const meta = {
  title: "Collaboration/DetailedCollaborationItem",
  component: DetailedCollaborationItem,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
상점 정보를 보여주는 리스트 카드입니다.

- 대표 썸네일, 상점명, 설명, 카테고리, 거리, 쿠폰 정보, 찜 버튼으로 구성됩니다.
- \`liked\` 값에 따라 하트 색상이 바뀌며, \`onLikeToggle\`으로 찜 상태를 변경할 수 있습니다.
- 카드 클릭 시 해당 상점 상세 페이지로 이동합니다.

\`\`\`tsx
<DetailedCollaborationItem
  thumbnailUrl="/images/sample.jpg"
  name="테스트 상점"
  description="방학동 감성카페와 꽃집 콜라보"
  category="카페"
  distance="도보 3분"
  coupon="음료 1+1 쿠폰"
  liked={true}
  onLikeToggle={handleLike}
  onClick={onClick}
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
    name: {
      control: "text",
      description: "상점명",
    },
    description: {
      control: "text",
      description: "간단한 소개 (최대 35자 권장)",
    },
    category: {
      control: "text",
      description: "상점 카테고리",
    },
    distance: {
      control: "text",
      description: "사용자 위치로부터 거리",
    },
    coupon: {
      control: "text",
      description: "쿠폰 안내 문구",
    },
    liked: {
      control: "boolean",
      description: "찜 여부 (하트 상태)",
    },
    onLikeToggle: {
      action: "찜 클릭",
      description: "하트 버튼 클릭 핸들러",
    },
    onClick: {
      action: "상점 상세페이지 이동",
      description: "스토어 아이템 클릭 핸들러",
    },
  },
} satisfies Meta<typeof DetailedCollaborationItem>;

export default meta;
type Story = StoryObj<typeof DetailedCollaborationItem>;

export const Default: Story = {
  args: {
    thumbnailUrl: "https://placehold.co/600x400/png",
    name: "살롱 드 송파: 아트 앤 크래프트 마켓",
    description: "감성 로컬 아트 작품을 만나는 전시 팝업관",
    category: "팝업",
    distance: "도보 5분",
    coupon: "선착순 50명 엽서 증정",
    liked: true,
    onLikeToggle: fn(),
    onClick: fn(),
  },
};

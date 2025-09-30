import { DetailedCollaborationItem } from "@/entities/collaboration";
import type { Meta, StoryObj } from "@storybook/nextjs";
import { fn } from "storybook/test";

const meta = {
  title: "Collaboration/DetailedCollaborationItem",
  component: DetailedCollaborationItem,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
협업 정보를 보여주는 리스트 카드입니다.

- 대표 썸네일, 협업명, 카테고리, 지역, 찜 버튼 등으로 구성됩니다.
- \`liked\` 값에 따라 하트 색상이 바뀌며, \`onLikeToggle\`으로 찜 상태를 변경할 수 있습니다.
- 카드 클릭 시 해당 협업 상세 페이지로 이동합니다.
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
      description: "협업명",
    },
    category: {
      control: "text",
      description: "협업 카테고리",
    },
    region: {
      control: "text",
      description: "주최 상점 지역",
    },
    storename: {
      control: "text",
      description: "주최 상점명",
    },
    isLiked: {
      control: "boolean",
      description: "좋아요 여부",
    },
    likedCount: {
      control: "number",
      description: "좋아요 값",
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
    title: "살롱 드 송파: 아트 앤 크래프트 마켓",
    category: "팝업",
    region: "도봉구",
    storename: "상점명",
    isLiked: true,
    likedCount: 0,
    onLikeToggle: fn(),
    onClick: fn(),
  },
};

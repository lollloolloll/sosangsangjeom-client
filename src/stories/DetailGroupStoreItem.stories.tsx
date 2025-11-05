import DetailGroupStoreItem from "@/entities/map/ui/DetailGroupStoreItem";
import type { Meta, StoryObj } from "@storybook/nextjs";
import { fn } from "storybook/test";

const meta = {
  title: "Map/DetailGroupStoreItem",
  component: DetailGroupStoreItem,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
지도에서 상점 그룹 정보를 보여주는 아이템입니다.
- 썸네일, 상점명, 지역, 소속 상점 수, 콜라보 수 등으로 구성됩니다.
- 최상위 div는 w-82 h-36, 패딩은 1rem으로 고정됩니다.
        `.trim(),
      },
    },
  },
  decorators: [
    (Story) => (
      <div
        className="bg-white p-4"
        style={{ width: "82rem", height: "36rem" }}
      >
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
      description: "상점명",
    },
    region: {
      control: "text",
      description: "상점 지역",
    },
    storeGroupCount: {
      control: "number",
      description: "소속 상점 수",
    },
    collaboCount: {
      control: "number",
      description: "콜라보 수",
    },
    onStoreGroupClick: {
      action: "소속 상점 목록 보기",
      description: "소속 상점 버튼 클릭 핸들러",
    },
    onCollaboClick: {
      action: "콜라보 목록 보기",
      description: "콜라보 버튼 클릭 핸들러",
    },
  },
} satisfies Meta<typeof DetailGroupStoreItem>;

export default meta;
type Story = StoryObj<typeof DetailGroupStoreItem>;

export const Default: Story = {
  args: {
    thumbnailUrl: "https://placehold.co/150x150/png",
    title: "강남역 베이커리 연합",
    region: "서울시 강남구",
    storeGroupCount: 12,
    collaboCount: 5,
    onStoreGroupClick: fn(),
    onCollaboClick: fn(),
  },
};

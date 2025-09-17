import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import StoreListItem from "@/entities/store/ui/StoreListItem";

const meta: Meta<typeof StoreListItem> = {
  title: "Store/StoreListItem",
  component: StoreListItem,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: "상점 정보를 리스트 형태로 보여주는 아이템 컴포넌트입니다.\n\n- 썸네일, 상점명, 카테고리, 주소를 표시합니다.\n- 검색 결과나 상점 목록 페이지에서 사용됩니다.\n\n```tsx\n<StoreListItem\n  thumbnail=\"/images/store.jpg\"\n  name=\"맛있는 베이커리\"\n  category=\"베이커리\"\n  address=\"서울시 강남구\"\n  onClick={handleClick}\n/>\n```\n",
      },
    },
  },
  argTypes: {
    name: {
      control: "text",
      description: "상점 이름",
    },
    category: {
      control: "text",
      description: "상점 카테고리",
    },
    address: {
      control: "text",
      description: "상점 주소",
    },
    thumbnail: {
      control: "text",
      description: "썸네일 이미지 URL",
    },
    onClick: {
      action: "clicked",
      description: "아이템 클릭 이벤트 핸들러",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    thumbnail: "https://placehold.co/48x48/png",
    name: "맛있는 베이커리",
    category: "베이커리",
    address: "서울시 강남구",
    onClick: fn(),
  },
};

export const NoImage: Story = {
  args: {
    name: "이미지 없는 상점",
    category: "음식점",
    address: "서울시 종로구",
    onClick: fn(),
  },
};

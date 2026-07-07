import type { Meta, StoryObj } from "@storybook/react";
import { StoreCard } from "@/entities/store";
import { fn } from "@storybook/test";

const meta = {
  title: "Store/StoreCard",
  component: StoreCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
\`StoreCard\`는 상점 썸네일, 상점명, 카테고리, 주소를 표시하는 카드형 UI입니다.

- 상점 정보를 리스트 형태로 시각화할 때 사용합니다.

\`\`\`tsx
<StoreCard
  thumbnail="/images/store-thumb.jpg"
  name="카페 봄날"
  category="카페"
  address="서울시 강남구 테헤란로 123"
  onClick={handleClick}
/>
\`\`\`
        `.trim(),
      },
    },
  },
  argTypes: {
    thumbnail: {
      control: "text",
      description: "상점 썸네일 이미지 URL",
    },
    name: {
      control: "text",
      description: "상점명",
    },
    category: {
      control: "text",
      description: "상점 카테고리명",
    },
    address: {
      control: "text",
      description: "상점 주소",
    },
    onClick: {
      action: "clicked",
      description: "카드 클릭 이벤트 핸들러",
    },
  },
} satisfies Meta<typeof StoreCard>;

export default meta;
type Story = StoryObj<typeof StoreCard>;

export const Default: Story = {
  args: {
    thumbnail: "/images/store-thumb.jpg",
    name: "카페 봄날",
    category: "카페",
    address: "서울시 강남구 테헤란로 123",
    onClick: fn(),
  },
};

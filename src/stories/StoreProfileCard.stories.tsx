import type { Meta, StoryObj } from "@storybook/nextjs";
import { fn } from "storybook/test";
import StoreProfileCard from "@/entities/store/ui/StoreProfileCard";

const meta: Meta<typeof StoreProfileCard> = {
  title: "Store/StoreProfileCard",
  component: StoreProfileCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
상점의 프로필 정보를 간략하게 보여주는 카드 컴포넌트입니다.

- 썸네일, 상점명, 카테고리, 주소 등을 표시합니다.
- isHost가 true일 경우 주최자임을 나타내는 UI가 추가될 수 있습니다.
- 현재는 주소 표시 여부로만 구분됩니다.

\`\`\`tsx
<StoreProfileCard
  thumbnailUrl="/images/store.jpg"
  storeName="소상상점"
  category="카페"
  address="서울시 성동구 성수동"
  isHost={false}
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    thumbnailUrl: {
      control: "text",
      description: "상점 썸네일 이미지 URL",
    },
    storeName: {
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
    isHost: {
      control: "boolean",
      description: "주최자 여부",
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
    thumbnailUrl: "https://placehold.co/60x60/E98478/FFFFFF/png",
    storeName: "소상상점",
    category: "카페",
    address: "서울시 성동구 성수동",
    isHost: false,
    onClick: fn(),
  },
};

export const Host: Story = {
  args: {
    thumbnailUrl: "https://placehold.co/60x60/78E98A/FFFFFF/png",
    storeName: "베이커리 앤 카페",
    category: "베이커리",
    address: "서울시 마포구 연남동",
    isHost: true,
    onClick: fn(),
  },
};

export const LongName: Story = {
  args: {
    thumbnailUrl: "https://placehold.co/60x60/8478E9/FFFFFF/png",
    storeName: "아주 긴 이름의 소상공인 상점입니다",
    category: "디저트카페",
    address: "서울시 종로구 인사동길 12번지 지하 1층",
    isHost: false,
    onClick: fn(),
  },
};

export const NoImage: Story = {
  args: {
    thumbnailUrl: "",
    storeName: "이미지 없는 상점",
    category: "소품샵",
    address: "서울시 홍대입구역 근처",
    isHost: false,
    onClick: fn(),
  },
};

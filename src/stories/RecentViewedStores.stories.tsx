import type { Meta, StoryObj } from "@storybook/nextjs";
import { fn } from "storybook/test";
import RecentViewedStores from "@/entities/search/ui/RecentViewedStores";

const meta: Meta<typeof RecentViewedStores> = {
  title: "Search/RecentViewedStores",
  component: RecentViewedStores,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
최근 본 상점 목록을 가로 스크롤 형태로 보여주는 컴포넌트입니다.

- 각 상점은 
*StoreRecommendedCard*
로 표시됩니다.
- '전체 삭제' 버튼으로 목록을 비울 수 있습니다.

\`\`\`tsx
<RecentViewedStores
  stores={[
    { id: 1, name: "카페A", address: "서울" },
    { id: 2, name: "상점B", address: "경기" },
  ]}
  onClearAll={handleClearAll}
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    stores: {
      control: "object",
      description: "최근 본 상점 정보 배열",
    },
    onClearAll: {
      action: "cleared",
      description: "전체 삭제 버튼 클릭 핸들러",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleStores = [
  {
    id: 1,
    name: "카페 봄날",
    thumbnail: "https://placehold.co/160x90/png",
    address: "서울시 강남구",
  },
  {
    id: 2,
    name: "연남 소품샵",
    thumbnail: "https://placehold.co/160x90/png",
    address: "서울시 마포구",
  },
  {
    id: 3,
    name: "성수 베이커리",
    thumbnail: "https://placehold.co/160x90/png",
    address: "서울시 성동구",
  },
  {
    id: 4,
    name: "독립서점 B페이지",
    thumbnail: "https://placehold.co/160x90/png",
    address: "서울시 종로구",
  },
];

export const Default: Story = {
  args: {
    stores: sampleStores,
    onClearAll: fn(),
  },
};

export const Empty: Story = {
  args: {
    stores: [],
    onClearAll: fn(),
  },
};

import type { Meta, StoryObj } from "@storybook/nextjs";
import PopularSearchItem from "@/entities/search/ui/PopularSearchItem";

const meta: Meta<typeof PopularSearchItem> = {
  title: "Search/PopularSearchItem",
  component: PopularSearchItem,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
인기 검색어 목록의 개별 항목을 표시하는 컴포넌트입니다.

- 순위, 키워드, 순위 변동 또는 'NEW' 뱃지를 표시합니다.
- 1~3위는 순위 숫자가 강조됩니다.

\
<PopularSearchItem rank={1} keyword=\"성수동 카페\" diff={2} />
<PopularSearchItem rank={2} keyword=\"팝업스토어\" isNew />
\
        `,
      },
    },
  },
  argTypes: {
    rank: {
      control: "number",
      description: "검색어 순위",
    },
    keyword: {
      control: "text",
      description: "검색어",
    },
    diff: {
      control: "number",
      description: "순위 변동 (양수: 상승, 음수: 하락)",
    },
    isNew: {
      control: "boolean",
      description: "'NEW' 뱃지 표시 여부",
    },
  },
  decorators: [
    (Story) => (
      <ul className="w-80">
        <Story />
      </ul>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const TopRank: Story = {
  name: "Top Rank (1-3위)",
  args: {
    rank: 1,
    keyword: "성수동 카페",
    diff: 2,
  },
};

export const NewKeyword: Story = {
  name: "New Keyword (NEW 뱃지)",
  args: {
    rank: 2,
    keyword: "팝업스토어",
    isNew: true,
  },
};

export const RankDown: Story = {
  name: "Rank Down (순위 하락)",
  args: {
    rank: 4,
    keyword: "연남동 소품샵",
    diff: -1, // 음수는 아이콘을 표시하지 않음
  },
};

export const NoChange: Story = {
  name: "No Change (순위 변동 없음)",
  args: {
    rank: 5,
    keyword: "디저트 맛집",
    diff: 0,
  },
};

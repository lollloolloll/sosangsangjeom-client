import type { Meta, StoryObj } from "@storybook/nextjs";
import ReviewKeywordBar from "@/entities/review/ui/ReviewKeywordBar";

const meta: Meta<typeof ReviewKeywordBar> = {
  title: "Review/ReviewKeywordBar",
  component: ReviewKeywordBar,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
리뷰 키워드의 통계를 막대 그래프 형태로 보여주는 컴포넌트입니다.

- 
rank
에 따라 막대의 색상이 달라집니다 (1위가 가장 진함).
- 
value
는 백분율(%) 값으로 막대의 너비를 결정합니다.
- 아이콘, 키워드 라벨을 표시합니다.

\`\`\`tsx
<ReviewKeywordBar
  label="분위기가 좋아요"
  iconUrl="/icons/mood.svg"
  value={85}
  rank={0}
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    label: {
      control: "text",
      description: "리뷰 키워드 텍스트",
    },
    iconUrl: {
      control: "text",
      description: "키워드 아이콘 URL",
    },
    value: {
      control: { type: "range", min: 0, max: 100, step: 1 },
      description: "막대 그래프의 너비 (백분율)",
    },
    rank: {
      control: { type: "number", min: 0 },
      description: "키워드 순위 (0부터 시작, 색상 결정)",
    },
  },
  decorators: [
    (Story) => (
      <div className="w-80 flex flex-col gap-2">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const FirstPlace: Story = {
  args: {
    label: "분위기가 좋아요",
    iconUrl: "https://placehold.co/20x20/png",
    value: 95,
    rank: 0,
  },
};

export const SecondPlace: Story = {
  args: {
    label: "사장님이 친절해요",
    iconUrl: "https://placehold.co/20x20/png",
    value: 80,
    rank: 1,
  },
};

export const ThirdPlace: Story = {
  args: {
    label: "음료가 맛있어요",
    iconUrl: "https://placehold.co/20x20/png",
    value: 60,
    rank: 2,
  },
};

export const FourthPlace: Story = {
  args: {
    label: "인테리어가 예뻐요",
    iconUrl: null,
    value: 45,
    rank: 3,
  },
};

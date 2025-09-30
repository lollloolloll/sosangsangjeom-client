import type { Meta, StoryObj } from "@storybook/nextjs";
import ReviewCard from "@/entities/review/ui/ReviewCard";

const meta: Meta<typeof ReviewCard> = {
  title: "Review/ReviewCard",
  component: ReviewCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
상점이나 협업에 대한 리뷰를 표시하는 카드 컴포넌트입니다.

- 작성자 프로필, 이름, 별점, 리뷰 내용, 작성일을 표시합니다.
- 리뷰 내용이 길 경우 3줄로 제한되며, '더보기'를 통해 전체 내용을 볼 수 있습니다.

\`\`\`tsx
<ReviewCard
  profileImageUrl="/path/to/profile.jpg"
  name="김리뷰"
  rating={5}
  content="분위기도 좋고 커피도 맛있어요!"
  date="2024-05-20T10:00:00Z"
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    profileImageUrl: {
      control: "text",
      description: "작성자 프로필 이미지 URL",
    },
    name: {
      control: "text",
      description: "작성자 이름",
    },
    rating: {
      control: { type: "range", min: 0, max: 5, step: 1 },
      description: "별점 (0-5)",
    },
    content: {
      control: "text",
      description: "리뷰 내용",
    },
    date: {
      control: "text",
      description: "리뷰 작성일 (ISO 8601 형식)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    profileImageUrl: "https://placehold.co/48x48/png",
    name: "김리뷰",
    rating: 5,
    content: "분위기도 좋고 커피도 맛있어요! 사장님도 친절하셔서 자주 방문하게 되네요. 추천합니다!",
    date: new Date().toISOString(),
  },
};

export const LongContent: Story = {
  args: {
    name: "박리뷰",
    rating: 4,
    content: "이곳의 시그니처 메뉴는 정말 특별합니다. 다른 곳에서는 맛볼 수 없는 독특한 맛이 있어요. 다만, 주말에는 사람이 많아서 웨이팅이 길 수 있으니 참고하세요. 그래도 기다릴 가치가 충분합니다. 매장 인테리어도 감각적이라 사진 찍기에도 좋습니다.",
    date: "2024-05-18T14:30:00Z",
  },
};

export const NoProfileImage: Story = {
  args: {
    name: "최리뷰",
    rating: 3,
    content: "그냥 평범했어요.",
    date: "2024-05-15T20:00:00Z",
  },
};

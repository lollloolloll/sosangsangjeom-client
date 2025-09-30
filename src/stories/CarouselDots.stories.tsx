import type { Meta, StoryObj } from "@storybook/nextjs";
import CarouselDots from "@/shared/ui/CarouselDots";

const meta: Meta<typeof CarouselDots> = {
  title: "Shared/CarouselDots",
  component: CarouselDots,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
캐러셀(슬라이더)의 현재 위치를 나타내는 점(dot) 인디케이터 컴포넌트입니다.

- total로 전체 아이템 수를, currentIndex로 현재 활성화된 아이템의 인덱스를 받습니다.
- 현재 인덱스에 해당하는 점은 길고 강조된 색으로 표시됩니다.

\`\`\`tsx
<CarouselDots total={5} currentIndex={2} />
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    total: {
      control: "number",
      description: "전체 아이템 수",
    },
    currentIndex: {
      control: "number",
      description: "현재 활성화된 아이템의 인덱스 (0부터 시작)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    total: 5,
    currentIndex: 0,
  },
};

export const Middle: Story = {
  args: {
    total: 5,
    currentIndex: 2,
  },
};

export const Last: Story = {
  args: {
    total: 5,
    currentIndex: 4,
  },
};

import type { Meta, StoryObj } from "@storybook/nextjs";
import Pagination from "@/shared/ui/Pagination";

const meta = {
  title: "Shared/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
Pagination은 현재 위치를 숫자로 표시하는 간단한 페이지네이션 UI 컴포넌트입니다.

- \`current\`는 현재 페이지 번호로, 1부터 시작합니다.
- \`total\`은 전체 페이지 수를 의미합니다.
- 좌측에는 현재 페이지, 우측에는 전체 페이지 수가 "/x" 형식으로 표시됩니다.
- 배경은 반투명 어두운 색이며, 작은 사이즈로 사용됩니다.
- 주로 배너 슬라이더 등 맥락형 컴포넌트 내 위치 표시용으로 사용됩니다.

\`\`\`tsx
<Pagination current={2} total={5} />
\`\`\`
        `.trim(),
      },
    },
  },
  argTypes: {
    current: {
      control: { type: "number", min: 1 },
      description: "현재 페이지 번호 (1부터 시작)",
    },
    total: {
      control: { type: "number", min: 1 },
      description: "전체 페이지 수",
    },
  },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    current: 1,
    total: 5,
  },
};

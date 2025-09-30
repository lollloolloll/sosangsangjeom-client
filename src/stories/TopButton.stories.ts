import type { Meta, StoryObj } from "@storybook/nextjs";
import TopButton from "@/shared/ui/button/TopButton";

const meta = {
  title: "Button/TopButton",
  component: TopButton,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
TopButton은 페이지 하단에 고정되어 표시되며, 클릭 시 화면을 최상단으로 부드럽게 스크롤합니다.

- 고정 위치: \`bottom: 2rem; right: 2rem;\`
- 일반적으로 스크롤 위치가 일정 이상 내려갔을 때 표시합니다.

\`\`\`tsx
<TopButton />
\`\`\`

\`\`\`tsx
// 예시: 300px 이상 스크롤 시 노출
{scrollY > 300 && <TopButton />}
\`\`\`
        `.trim(),
      },
    },
  },
  argTypes: {},
} satisfies Meta<typeof TopButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

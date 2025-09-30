import type { Meta, StoryObj } from "@storybook/nextjs";
import { CollaborationCreateTitle } from "@/entities/collaboration";

const meta = {
  title: "Collaboration/CollaborationCreateTitle",
  component: CollaborationCreateTitle,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
CollaborationCreateTitle 컴포넌트는 협업 생성 화면의 주요 제목을 표시합니다.

- 텍스트는 \`title\` prop으로 전달되며, 중앙 정렬 및 볼드 스타일로 렌더링됩니다.
- 스타일은 text-title 사이즈, 진한 회색(\`text-gray-900\`)으로 설정되어 있습니다.
- 주로 협업 글 작성 플로우 상단에 사용됩니다.

\`\`\`tsx
<CollaborationCreateTitle title="원하시는 협업 방식을 선택해주세요" />
\`\`\`
        `.trim(),
      },
    },
  },
  argTypes: {
    title: {
      control: "text",
      description: "표시할 제목 텍스트",
    },
  },
} satisfies Meta<typeof CollaborationCreateTitle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "원하시는 협업 방식을 선택해주세요",
  },
};

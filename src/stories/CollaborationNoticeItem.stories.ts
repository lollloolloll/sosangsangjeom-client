import type { Meta, StoryObj } from "@storybook/nextjs";
import CollaborationNoticeItem from "@/entities/collaboration/ui/new/CollaborationNoticeItem";

const meta = {
  title: "Collaboration/CollaborationNoticeItem",
  component: CollaborationNoticeItem,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
CollaborationNoticeItem 컴포넌트는 협업 생성 완료 전에 사용자에게 주의사항을 안내하는 리스트 아이템입니다.

- 숫자(\`number\`)와 메시지(\`message\`)를 함께 표시합니다.
- 숫자는 회색 배경의 원형 뱃지로 강조되어 표시됩니다.
- 메시지는 본문 스타일(\`text-body\`)로 출력됩니다.

\`\`\`tsx
<CollaborationNoticeItem
  number={1}
  message="협업 시작 전 팀원들과 충분한 소통을 하고 역할을 명확히 분담하세요."
/>
\`\`\`
        `.trim(),
      },
    },
  },
  argTypes: {
    number: {
      control: "number",
      description: "주의사항 번호 (1, 2, 3...)",
    },
    message: {
      control: "text",
      description: "주의사항 텍스트 내용",
    },
  },
} satisfies Meta<typeof CollaborationNoticeItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    number: 1,
    message:
      "협업 시작 전 팀원들과 충분한 소통을 하고 역할을 명확히 분담하세요.",
  },
};

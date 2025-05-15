import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { CollaborationParticipantCard } from "@/entities/collaboration";

const meta = {
  title: "Collaboration/CollaborationParticipantCard",
  component: CollaborationParticipantCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
CollaborationParticipantCard 컴포넌트는 협업 참여자를 선택하거나, 인원을 조정할 수 있는 카드형 UI입니다.

- 썸네일 이미지(\`thumbnailUrl\`)를 표시합니다.
- \`title\`, \`description\` 텍스트를 표시합니다.
- \`isCount\`가 true인 경우, 인원 수 조정 버튼(- / +)과 현재 인원(\`count\`)을 표시합니다.
- 인원 수는 \`onIncrease\`, \`onDecrease\` 핸들러로 제어합니다.

\`\`\`tsx
<CollaborationParticipantCard
  title="1:1 협업"
  description="두 명이 함께하는 협업입니다."
  thumbnailUrl="https://placehold.co/600x400"
  isCount
  count={2}
  max={5}
  onIncrease={() => {}}
  onDecrease={() => {}}
/>
\`\`\`
        `.trim(),
      },
    },
  },
  argTypes: {
    title: { control: "text", description: "카드 제목 (협업 타입)" },
    description: { control: "text", description: "카드 설명 텍스트" },
    thumbnailUrl: { control: "text", description: "썸네일 이미지 URL" },
    isSelected: {
      control: "boolean",
      description: "선택된 상태 여부 ",
    },
    onClick: {
      action: "clicked",
      description: "카드 클릭 핸들러",
    },
    isCount: {
      control: "boolean",
      description: "인원 수 조정 기능 활성화 여부",
    },
    count: {
      control: "number",
      description: "현재 인원 수 (isCount=true 시 표시)",
    },
    max: { control: "number", description: "최대 인원 수 제한" },
    onIncrease: {
      action: "increase clicked",
      description: "인원 추가 버튼 클릭 핸들러",
    },
    onDecrease: {
      action: "decrease clicked",
      description: "인원 감소 버튼 클릭 핸들러",
    },
  },
} satisfies Meta<typeof CollaborationParticipantCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "1:1 협업",
    description:
      "두 명이 함께하는 협업입니다. 서로의 경험을 나누고 협력할 수 있어요.",
    thumbnailUrl: "https://placehold.co/600x400",
    isSelected: false,
    onClick: fn(),
    isCount: false,
  },
};

export const WithCounter: Story = {
  args: {
    title: "단체 협업",
    description: "최대 5명까지 함께하는 단체 협업입니다.",
    thumbnailUrl: "https://placehold.co/600x400",
    isSelected: true,
    onClick: fn(),
    isCount: true,
    count: 2,
    max: 5,
    onIncrease: fn(),
    onDecrease: fn(),
  },
};

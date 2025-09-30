import { Meta, StoryObj } from "@storybook/nextjs";
import Badge from "@/shared/ui/Badge";

const meta: Meta<typeof Badge> = {
  title: "Shared/Badge",
  component: Badge,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
아이콘 또는 버튼에 붙는 **뱃지 컴포넌트**입니다.

- \`type\`으로 뱃지 스타일을 선택할 수 있습니다:  
  - \`dot\`: 빨간색 점  
  - \`number\`: 알림 개수를 숫자로 표시
- \`count\`는 number 타입에서만 사용되며, 최대 99+로 표기됩니다.
- \`position\`은 **absolute 위치 클래스**로 지정됩니다 (예: \`top-0 right-0\`).

\`\`\`tsx
<Badge type="dot" position="top-0 right-0" />
<Badge type="number" count={5} position="top-1 right-1" />
\`\`\`
        `.trim(),
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: "radio",
      options: ["dot", "number"],
      description: "뱃지 타입 (dot 또는 숫자)",
    },
    count: {
      control: "number",
      description: "알림 개수 (type이 'number'일 때만 사용)",
    },
    position: {
      control: "text",
      description: "뱃지의 위치 (absolute 기준 Tailwind 클래스)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Dot: Story = {
  args: {
    type: "dot",
    position: "top-0 right-0",
  },
};

export const Number: Story = {
  args: {
    type: "number",
    count: 4,
    position: "top-0 right-0",
  },
};

export const NumberLarge: Story = {
  args: {
    type: "number",
    count: 120,
    position: "top-0 right-0",
  },
};

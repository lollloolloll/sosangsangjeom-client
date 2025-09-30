import type { Meta, StoryObj } from "@storybook/nextjs";
import FavoriteButton from "@/shared/ui/button/FavoriteButton";
import { fn } from "storybook/test";

const meta = {
  title: "Button/FavoriteButton",
  component: FavoriteButton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
하트를 눌러 찜(좋아요) 상태를 토글할 수 있는 버튼 컴포넌트입니다.

- \`isSelected\`가 true일 경우, 빨간색 하트가 표시됩니다.
- \`onToggle\` 함수는 클릭 시 실행되며, 찜 상태를 변경하는 로직과 연결할 수 있습니다.
- 주로 협업 아이템 또는 콘텐츠 카드의 좋아요 UI에 사용됩니다.

\`\`\`tsx
<FavoriteButton isSelected={liked} onToggle={handleToggle} />
\`\`\`
        `.trim(),
      },
    },
  },
  argTypes: {
    isSelected: {
      control: "boolean",
      description: "좋아요 상태 여부 (선택 시 빨간 하트)",
    },
    onToggle: {
      action: "toggled",
      description: "버튼 클릭 시 호출되는 콜백",
    },
  },
} satisfies Meta<typeof FavoriteButton>;

export default meta;
type Story = StoryObj<typeof FavoriteButton>;

export const Default: Story = {
  args: {
    isSelected: false,
    onToggle: fn(),
  },
};

export const Selected: Story = {
  args: {
    isSelected: true,
    onToggle: fn(),
  },
};

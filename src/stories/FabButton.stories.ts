import FabButton from "@/shared/ui/button/FabButton";
import type { Meta, StoryObj } from "@storybook/nextjs";
import { fn } from "storybook/test";

const meta = {
  title: "Button/FabButton",
  component: FabButton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
FAB(Floating Action Button)은 화면 우측 하단 등 고정 위치에 떠 있는 버튼으로,  
주로 새로운 작업(예: 글쓰기, 등록 등)을 시작할 때 사용됩니다.

- 내부에는 플러스 아이콘이 들어 있으며, 색상은 기본적으로 녹색입니다.
- \`onClick\` 콜백을 통해 기능을 바인딩할 수 있습니다.
- 스타일은 원형이며 고정 위치 등은 사용하는 페이지에서 지정해줘야 합니다.

\`\`\`tsx
<FabButton onClick={handleFabClick} />
\`\`\`
        `.trim(),
      },
    },
  },
  argTypes: {
    onClick: {
      action: "clicked",
      description: "버튼 클릭 시 호출되는 이벤트 핸들러",
    },
  },
} satisfies Meta<typeof FabButton>;

export default meta;
type Story = StoryObj<typeof FabButton>;

export const Default: Story = {
  args: {
    onClick: fn(),
  },
};

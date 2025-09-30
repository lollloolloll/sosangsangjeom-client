import { Meta, StoryObj } from "@storybook/nextjs";
import Navbar from "@/widgets/navbar/ui/Navbar";

const meta = {
  title: "Widgets/Navbar",
  component: Navbar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Navbar는 서비스 하단에 고정되어 사용되는 글로벌 네비게이션 바(GNB) 컴포넌트입니다.

- 총 5개의 아이템("홈", "지도", "협업", "알림", "MY")으로 구성됩니다.
- 각 아이템은 내부적으로 \`NavItem\` 컴포넌트를 사용하며, 선택 상태 및 뱃지 여부를 지원합니다.
\`\`\`tsx
<Navbar />
\`\`\`
        `.trim(),
      },
    },
  },
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

import { fn } from '@storybook/test';
import { Meta, StoryObj } from '@storybook/react';
import Navbar from '@/widgets/navbar/ui/Navbar';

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

- 총 5개의 아이템("홈", "지도", "텍스트", "알림", "MY")으로 구성됩니다.
- 각 아이템은 내부적으로 \`NavItem\` 컴포넌트를 사용하며, 선택 상태 및 뱃지 여부를 지원합니다.
- 뱃지는 \`badgeData\`를 통해 제어되며, 각 아이템 별로 \`dot\` 또는 \`number\` 형식이 가능합니다.
- 클릭 시 \`onNavItemClick\` 콜백으로 선택된 label을 전달합니다.

\`\`\`tsx
<Navbar
  onNavItemClick={(navItem) => console.log(navItem)}
  badgeData={{
    "텍스트": { type: "dot", count: 0 },
    "알림": { type: "number", count: 12 }
  }}
/>
\`\`\`
        `.trim(),
      },
    },
  },
  
  argTypes: {
    onNavItemClick: {
      action: "clicked",
      description: "네비게이션 아이템 클릭 이벤트 (label이 string으로 전달됨)",
    },
    badgeData: {
      control: "object",
      description: "각 네비게이션 아이템에 표시할 뱃지 정보 (dot 또는 number)",
    },
  },
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    onNavItemClick: fn(),
    badgeData: {
      "텍스트": { type: "dot", count: 0 },
      "알림": { type: "number", count: 20 },
    },
  },
};

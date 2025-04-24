import { fn } from '@storybook/test';
import { Meta, StoryObj } from "@storybook/react";
import NavItem from "@/shared/ui/NavItem";

const meta = {
  title: "Shared/NavItem",
  component: NavItem,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
하단 네비게이션 바(GNB)에서 사용되는 단일 아이템 컴포넌트입니다.

- \`label\`에 따라 아이콘이 자동 매핑됩니다. ("홈", "지도", "텍스트", "알림", "MY")
- \`isSelected\` 값에 따라 강조 스타일이 적용됩니다.
- \`badgeType\`과 \`badgeCount\`를 통해 알림 뱃지를 나타낼 수 있습니다.
- 내부적으로 \`IconButton\`을 사용해 아이콘과 뱃지를 렌더링합니다.

\`\`\`tsx
<NavItem
  label="알림"
  isSelected={false}
  badgeType="number"
  badgeCount={3}
  onClick={handleClick}
/>
\`\`\`
        `.trim(),
      },
    },
  },
  argTypes: {
    label: {
      control: "radio",
      options: ["홈", "지도", "텍스트", "알림", "MY"],
      description: "네비게이션 아이템 텍스트 (아이콘 자동 매핑됨)",
    },
    isSelected: {
      control: "boolean",
      description: "현재 선택된 아이템 여부",
    },
    badgeType: {
      control: "radio",
      options: ["dot", "number"],
      description: "뱃지 타입 (dot 또는 숫자)",
    },
    badgeCount: {
      control: "number",
      description: "뱃지 타입이 'number'일 때 표시할 숫자 값",
    },
    onClick: {
      action: "clicked",
      description: "아이템 클릭 이벤트 핸들러",
    },
  },
} satisfies Meta<typeof NavItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "홈",
    isSelected: false,
    onClick: fn(),
  },
};

export const IsSelected: Story = {
  args: {
    label: "텍스트",
    isSelected: true,
    onClick: fn(),
  },
};

export const DotBadge: Story = {
  args: {
    label: "알림",
    isSelected: false,
    onClick: fn(),
    badgeType: "dot",
  },
};

export const NumberBadge: Story = {
  args: {
    label: "알림",
    isSelected: false,
    onClick: fn(),
    badgeType: "number",
    badgeCount: 100,
  },
};

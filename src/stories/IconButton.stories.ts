import { fn } from '@storybook/test';
import { Meta, StoryObj } from "@storybook/react";
import IconButton from "@/shared/ui/button/IconButton";
import Home from "@icons/gnb/home.svg";

const meta = {
  title: "Button/IconButton",
  component: IconButton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
아이콘만 보여주는 버튼 컴포넌트입니다.

- \`icon\`에는 React 컴포넌트 형태의 SVG 아이콘을 전달합니다.
- \`isSelected\`가 true일 경우 강조된 색상으로 표시됩니다.
- \`badgeType\` 및 \`badgeCount\`를 통해 dot 또는 숫자 뱃지를 표시할 수 있습니다.
- 내부적으로 \`Badge\` 컴포넌트를 활용해 알림 표시를 지원합니다.

\`\`\`tsx
<IconButton icon={Home} isSelected={false} onClick={handleClick} />
<IconButton icon={Home} badgeType="number" badgeCount={3} />
\`\`\`
        `.trim(),
      },
    },
  },
  argTypes: {
    icon: {
      control: false,
      description: "표시할 SVG 아이콘 컴포넌트",
    },
    onClick: {
      action: "clicked",
      description: "아이콘 클릭 시 호출되는 이벤트 핸들러",
    },
    isSelected: {
      control: "boolean",
      description: "아이콘이 강조된 상태인지 여부",
    },
    badgeType: {
      control: "radio",
      options: ["dot", "number"],
      description: "뱃지 종류 (dot 또는 number)",
    },
    badgeCount: {
      control: "number",
      description: "뱃지 타입이 'number'일 경우 표시할 숫자",
    },
  },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    icon: Home,
    onClick: fn(),
    isSelected: false,
  },
};

export const IsSelected: Story = {
  args: {
    icon: Home,
    onClick: fn(),
    isSelected: true,
  },
};

export const DotBadge: Story = {
  args: {
    icon: Home,
    onClick: fn(),
    isSelected: false,
    badgeType: "dot",
  },
};

export const NumberBadge: Story = {
  args: {
    icon: Home,
    onClick: fn(),
    isSelected: false,
    badgeType: "number",
    badgeCount: 9,
  },
};

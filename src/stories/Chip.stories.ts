import { fn } from "@storybook/test";
import { Meta, StoryObj } from "@storybook/react";
import Chip from "@/shared/ui/Chip";

const meta = {
  title: "Shared/Chip",
  component: Chip,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
Chip 컴포넌트는 필터나 정렬 조건 등 간단한 태그형 버튼을 표현할 때 사용됩니다.

- \`children\`에는 텍스트 콘텐츠를 전달합니다.
- \`isSelected\`가 true일 경우 강조된 색상과 테두리로 표현됩니다.
- \`close\`이 true일 경우 엑스 아이콘이 우측에 표시되어 삭제할 수 있는 chip UI로 활용됩니다.
- \`dropdown\`이 true일 경우 화살표 아이콘이 우측에 표시되어 드롭다운 메뉴 유도 UI로 활용됩니다.
- \`onClick\`은 클릭 시 호출되는 콜백입니다.

\`\`\`tsx
<Chip isSelected={true} dropdown onClick={handleClick}>
  정렬
</Chip>
\`\`\`
        `.trim(),
      },
    },
  },
  argTypes: {
    children: {
      control: "text",
      description: "칩 내부 텍스트",
    },
    isSelected: {
      control: "boolean",
      description: "선택된 상태 여부 (배경 강조)",
    },
    close: {
      control: "boolean",
      description: "우측 엑스 표시 여부",
    },
    dropdown: {
      control: "boolean",
      description: "우측 드롭다운 화살표 표시 여부",
    },
    onClick: {
      action: "clicked",
      description: "클릭 시 호출되는 이벤트 핸들러",
    },
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof Chip>;

export const Default: Story = {
  args: {
    children: "협업추천상점",
    isSelected: false,
    dropdown: false,
    onClick: fn(),
  },
};

export const IsSelected: Story = {
  args: {
    children: "인기상점",
    isSelected: true,
    dropdown: false,
    onClick: fn(),
  },
};

export const Close: Story = {
  args: {
    children: "정렬",
    isSelected: false,
    close: true,
    onClick: fn(),
  },
};

export const Dropdown: Story = {
  args: {
    children: "정렬",
    isSelected: false,
    dropdown: true,
    onClick: fn(),
  },
};

export const SelectedWithDropdown: Story = {
  args: {
    children: "거리순",
    isSelected: true,
    dropdown: true,
    onClick: fn(),
  },
};

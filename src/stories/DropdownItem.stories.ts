import { Meta, StoryObj } from "@storybook/react";
import DropdownItem from "@/shared/ui/DropdownItem";
import { fn } from "@storybook/test";

const meta = {
  title: "Shared/DropdownItem",
  component: DropdownItem,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
DropdownItem은 드롭다운 또는 팝오버 메뉴에서 항목을 나타내는 컴포넌트입니다.

- \`children\`에는 항목 이름을 문자열로 전달합니다.
- \`isSelected\`가 true일 경우 배경색이 강조되어 선택된 상태를 나타냅니다.
- 클릭 시 \`onClick\` 핸들러가 호출되어 항목 선택 처리를 수행할 수 있습니다.

주로 정렬 메뉴, 필터 옵션 등에 사용됩니다.

\`\`\`tsx
<DropdownItem isSelected={false} onClick={handleClick}>
  최신순
</DropdownItem>
\`\`\`
        `.trim(),
      },
    },
  },
  argTypes: {
    children: {
      control: "text",
      description: "드롭다운 항목에 표시될 텍스트",
    },
    isSelected: {
      control: "boolean",
      description: "선택된 항목 여부 (배경색 강조)",
    },
    onClick: {
      action: "clicked",
      description: "항목 클릭 시 실행되는 이벤트 핸들러",
    },
  },
} satisfies Meta<typeof DropdownItem>;

export default meta;
type Story = StoryObj<typeof DropdownItem>;

export const Default: Story = {
  args: {
    children: "최신순",
    isSelected: false,
    onClick: fn(),
  },
};

export const IsSelected: Story = {
  args: {
    children: "인기순",
    isSelected: true,
    onClick: fn(),
  },
};

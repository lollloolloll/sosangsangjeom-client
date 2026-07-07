import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { CollaborationMethodItem } from "@/entities/collaboration";

const meta = {
  title: "Collaboration/CollaborationMethodItem",
  component: CollaborationMethodItem,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
CollaborationMethodItem 컴포넌트는 협업 방식 선택 화면에서 각 협업 방식을 보여주는 항목입니다.

- \`method\`는 협업 방식의 이름(제목)을 표시합니다.
- \`description\`은 해당 방식에 대한 간략한 설명을 제공합니다.
- \`tag\`는 추가 정보를 강조 표시하기 위해 사용되며, Tag 컴포넌트를 활용합니다.
- 클릭 시 \`onClick\` 핸들러가 호출됩니다.

\`\`\`tsx
<CollaborationMethodItem
  method="공동 할인"
  description="여러 매장이 함께 할인 행사를 열어 고객을 유치해요."
  tag="방문자 수 230% 증가"
  onClick={() => {}}
/>
\`\`\`
        `.trim(),
      },
    },
  },
  argTypes: {
    typeValue: {
      control: "text",
      description: "협업 방식 이름",
    },
    description: {
      control: "text",
      description: "협업 방식에 대한 간단한 설명",
    },
    category: {
      control: "object",
      description: "협업 방식에 하위 카테고리",
    },
    isSelected: {
      control: "boolean",
      description: "선택된 상태 여부 ",
    },
    onClick: {
      action: "clicked",
      description: "아이템 클릭 시 호출되는 핸들러",
    },
    selectedCategoryId: {
      control: "number",
      description: "선택된 하위 카테고리",
    },
    onSelectCategory: {
      action: "clicked",
      description: "하위 카테고리 클릭 시 호출되는 핸들러",
    },
  },
} satisfies Meta<typeof CollaborationMethodItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    typeValue: "공동 할인",
    description: "여러 매장이 함께 할인 행사를 열어 고객을 유치해요.",
    isSelected: false,
    onClick: fn(),
    category: [],
  },
};

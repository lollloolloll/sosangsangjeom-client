import type { Meta, StoryObj } from "@storybook/nextjs";
import { fn } from "storybook/test";
import MethodDetailOptionSelector from "@/entities/collaboration/ui/new/MethodDetailOptionSelector";

const meta: Meta<typeof MethodDetailOptionSelector> = {
  title: "Collaboration/New/MethodDetailOptionSelector",
  component: MethodDetailOptionSelector,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
'함께 제작' 협업 방식의 세부 카테고리를 선택하는 컴포넌트입니다.

- 버튼 형태로 여러 옵션을 보여주며, 하나를 선택할 수 있습니다.
- 선택된 옵션은 강조 표시됩니다.

\`\`\`tsx
<MethodDetailOptionSelector
  category={[{id: 1, value: '음료'}, {id: 2, value: '디저트'}]}
  selectId={1}
  onClick={handleSelect}
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    category: {
      control: "object",
      description: "선택할 수 있는 카테고리 목록",
    },
    selectId: {
      control: "number",
      description: "현재 선택된 카테고리의 ID",
    },
    onClick: {
      action: "clicked",
      description: "카테고리 버튼 클릭 이벤트 핸들러",
    },
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    category: [
      { id: 1, value: "음료" },
      { id: 2, value: "디저트" },
      { id: 3, value: "굿즈" },
      { id: 4, value: "패키지" },
      { id: 5, value: "기타" },
    ],
    selectId: 2,
    onClick: fn(),
  },
};

export const FirstSelected: Story = {
  args: {
    category: [
      { id: 1, value: "음료" },
      { id: 2, value: "디저트" },
      { id: 3, value: "굿즈" },
    ],
    selectId: 1,
    onClick: fn(),
  },
};

export const ManyOptions: Story = {
  args: {
    category: [
      { id: 1, value: "음료" },
      { id: 2, value: "디저트" },
      { id: 3, value: "굿즈" },
      { id: 4, value: "패키지" },
      { id: 5, value: "기타" },
      { id: 6, value: "이벤트" },
      { id: 7, value: "체험" },
    ],
    selectId: 5,
    onClick: fn(),
  },
};

import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import CollaborationMethodItem from "@/entities/collaboration/ui/new/CollaborationMethodItem";

const meta: Meta<typeof CollaborationMethodItem> = {
  title: "Collaboration/New/CollaborationMethodItem",
  component: CollaborationMethodItem,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "\n협업 생성 과정에서 협업 방식을 선택하는 아이템 컴포넌트입니다.\n\n- 아이콘, 방식 이름, 설명을 표시합니다.\n- 선택 시 강조 테두리가 적용됩니다.\n- '함께 제작' 방식의 경우, 하위에 세부 카테고리를 선택하는 \`MethodDetailOptionSelector\`가 함께 표시됩니다.\n\n\`\`\`tsx\n<CollaborationMethodItem\n  typeValue=\"함께 제작\"\n  description=\"새로운 상품이나 서비스를 함께 만들어요.\"\n  isSelected={true}\n  iconUrl=\"/icons/make.svg\"\n  category={[{id: 1, value: '음료'}, {id: 2, value: '디저트'}]}\n  selectedCategoryId={1}\n  onSelectCategory={handleSelect}\n  onClick={handleClick}\n/>\n\`\`\`\n        ",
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
      description: "협업 방식 설명",
    },
    isSelected: {
      control: "boolean",
      description: "선택 여부",
    },
    onClick: {
      action: "clicked",
      description: "아이템 클릭 이벤트 핸들러",
    },
    iconUrl: {
      control: "text",
      description: "아이콘 이미지 URL",
    },
    category: {
      control: "object",
      description: "'함께 제작' 방식의 세부 카테고리 목록",
    },
    selectedCategoryId: {
      control: "number",
      description: "선택된 세부 카테고리 ID",
    },
    onSelectCategory: {
      action: "categorySelected",
      description: "세부 카테고리 선택 이벤트 핸들러",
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
    typeValue: "공간 나눔",
    description: "가게의 남는 공간을 공유해요.",
    isSelected: false,
    iconUrl: "https://placehold.co/48x48/png",
    onClick: fn(),
  },
};

export const Selected: Story = {
  args: {
    typeValue: "공동 이벤트",
    description: "함께 이벤트를 열어 가게를 홍보해요.",
    isSelected: true,
    iconUrl: "https://placehold.co/48x48/png",
    onClick: fn(),
  },
};

export const WithDetailOptions: Story = {
  name: "With Detail Options (함께 제작)",
  args: {
    typeValue: "함께 제작",
    description: "새로운 상품이나 서비스를 함께 만들어요.",
    isSelected: true,
    iconUrl: "https://placehold.co/48x48/png",
    category: [
      { id: 1, value: "음료" },
      { id: 2, value: "디저트" },
      { id: 3, value: "굿즈" },
    ],
    selectedCategoryId: 1,
    onSelectCategory: fn(),
    onClick: fn(),
  },
};

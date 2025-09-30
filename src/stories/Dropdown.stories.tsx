import { Meta, StoryObj, StoryFn } from "@storybook/nextjs";
import Dropdown, { IDropdownProps } from "@/shared/ui/Dropdown";
import { fn } from "storybook/test";
import React from "react";

const meta = {
  title: "Shared/Dropdown",
  component: Dropdown,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    viewport: {
      defaultViewport: "responsive",
    },
    backgrounds: {
      default: "light",
    },
    docs: {
      description: {
        component: `
Dropdown은 리스트형 옵션을 선택할 수 있는 컴포넌트입니다.  
주로 정렬 기준, 필터 항목 등을 선택할 때 사용됩니다.

- \`dropdownList\`는 표시할 항목 배열입니다.
- \`selectedItem\`은 현재 선택된 항목이며 강조 표시됩니다.
- \`onDropdownItemClick\`은 특정 항목 클릭 시 호출되는 핸들러입니다.
- \`isOpen\`이 true일 경우 드롭다운이 노출됩니다.
- 외부 클릭 시 \`onClose\`가 호출되어 드롭다운이 닫히도록 제어할 수 있습니다.

\`\`\`tsx
<Dropdown
  dropdownList={["최신순", "인기순"]}
  selectedItem="최신순"
  isOpen={true}
  onDropdownItemClick={handleSelect}
  onClose={handleClose}
/>
\`\`\`
        `.trim(),
      },
    },
  },
  argTypes: {
    dropdownList: {
      control: "object",
      description: "드롭다운 내에 표시할 항목 목록",
    },
    selectedItem: {
      control: "text",
      description: "현재 선택된 항목 (강조 표시)",
    },
    isOpen: {
      control: "boolean",
      description: "드롭다운 노출 여부",
    },
    onDropdownItemClick: {
      action: "clicked",
      description: "항목 클릭 시 실행되는 콜백",
    },
    onClose: {
      action: "closed",
      description: "드롭다운 외부 클릭 등으로 닫힐 때 실행되는 콜백",
    },
    position: {
      control: "object",
      description: "드롭다운의 위치 좌표 (top, left)",
    },
  },
} satisfies Meta<typeof Dropdown>;

export default meta;
type Story = StoryObj<IDropdownProps<string>>;

export const Default: Story = {
  args: {
    dropdownList: ["최신순", "인기순", "마감임박순"],
    selectedItem: "인기순",
    isOpen: true,
    onDropdownItemClick: fn(),
    onClose: fn(),
    position: { top: 0, left: 0 },
  },
  decorators: [
    (Story: StoryFn) => (
      <div style={{ width: "100vw", height: "100vh", padding: "20px" }}>
        <Story />
      </div>
    ),
  ],
};

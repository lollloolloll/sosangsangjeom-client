import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import TabList from "@/shared/ui/TabList";

const meta: Meta<typeof TabList> = {
  title: "Shared/TabList",
  component: TabList,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
여러 탭을 리스트 형태로 보여주는 컴포넌트입니다.

- 선택된 탭은 하단에 강조선과 함께 굵은 텍스트로 표시됩니다.
- 탭 클릭 시 
onChange
 콜백으로 선택된 탭의 인덱스를 전달합니다.

\`\`\`tsx
<TabList
  tabs={["진행중인 협업", "지난 협업"]}
  selected={0}
  onChange={handleTabChange}
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    tabs: {
      control: "object",
      description: "탭 이름 배열",
    },
    selected: {
      control: "number",
      description: "현재 선택된 탭의 인덱스",
    },
    onChange: {
      action: "changed",
      description: "탭 변경 시 호출되는 콜백 (선택된 인덱스 전달)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const TwoTabs: Story = {
  args: {
    tabs: ["진행중인 협업", "지난 협업"],
    selected: 0,
    onChange: fn(),
  },
};

export const ThreeTabs: Story = {
  args: {
    tabs: ["상점 정보", "운영 시간", "추가 정보"],
    selected: 1,
    onChange: fn(),
  },
};

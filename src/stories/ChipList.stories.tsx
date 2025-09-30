import { Meta, StoryObj } from "@storybook/nextjs";
import ChipList from "@/widgets/chipList/ui/ChipList";
import { fn } from "storybook/test";

const meta: Meta<typeof ChipList> = {
  title: "Widgets/ChipList",
  component: ChipList,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
ChipList는 드롭다운 메뉴와 함께 칩 버튼을 수평으로 나열하는 UI 컴포넌트입니다.  
정렬 옵션 + 카테고리 필터와 같은 형태로 함께 사용됩니다.

- \`dropdown\`이 존재하면 정렬 버튼(Chip + Dropdown) 형태로 왼쪽에 표시됩니다.
- \`chipList\`는 필터용 Chip 버튼 리스트입니다.
- 드롭다운은 내부에서 열림/닫힘 상태를 관리하며, 외부에서 제어하지 않습니다.
- 각 Chip 또는 드롭다운 항목 클릭 시 콜백을 통해 값을 전달합니다.

\`\`\`tsx
<ChipList
  dropdown={["최신순", "인기순"]}
  chipList={["협업추천", "협업오픈"]}
  onChipClick={(chip) => console.log(chip)}
  onDropdownItemClick={(item) => console.log(item)}
/>
\`\`\`
        `.trim(),
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="h-[40vh] overflow-x-auto">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    dropdown: {
      control: "object",
      description: "정렬 등 드롭다운 항목 리스트",
    },
    chipList: {
      control: "object",
      description: "표시할 칩 리스트",
    },
    onChipClick: {
      action: "clicked",
      description: "칩 클릭 시 실행되는 콜백 (선택 or 선택 해제)",
    },
    onDropdownItemClick: {
      action: "clicked",
      description: "드롭다운 항목 클릭 시 실행되는 콜백",
    },
  },
};

export default meta;
type Story = StoryObj<typeof ChipList>;

export const Default: Story = {
  args: {
    dropdown: ["최신순", "인기순", "마감임박순"],
    chipList: ["인기상점", "협업오픈상점", "협업추천상점"],
    onChipClick: fn(),
    onDropdownItemClick: fn(),
  },
};

export const NoDropdown: Story = {
  args: {
    chipList: ["인기상점", "협업오픈상점", "협업추천상점"],
    onChipClick: fn(),
  },
};

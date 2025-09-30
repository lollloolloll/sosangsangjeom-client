import type { Meta, StoryObj } from "@storybook/nextjs";
import { SelectBox } from "@/shared";
import { fn } from "storybook/test";

const meta = {
  title: "Shared/SelectBox",
  component: SelectBox,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
MultiSelectDropdown 컴포넌트는 다중 선택 가능한 드롭다운 리스트입니다.

- 기본은 플레이스홀더를 보여주며, 선택된 항목이 있으면 항목 이름을 표시합니다.
- 클릭 시 옵션 목록이 아래로 펼쳐지고, 각각의 옵션은 체크박스로 다중 선택할 수 있습니다.
- 선택된 경우 텍스트 컬러가 초록색(\`text-green-600\`)으로 변경됩니다.

\`\`\`tsx
<MultiSelectDropdown
  options={["옵션1", "옵션2", "옵션3"]}
  selectedOptions={selectedOptions}
  onChange={setSelectedOptions}
  placeholder="옵션을 선택해주세요"
/>
\`\`\`
        `.trim(),
      },
    },
  },
  argTypes: {
    options: {
      control: { type: "object" },
      description: "드롭다운에 표시될 선택지 목록",
    },
    selectedOptions: {
      control: { type: "object" },
      description: "현재 선택된 옵션 배열",
    },
    placeholder: {
      control: "text",
      description: "선택하지 않았을 때 표시될 플레이스홀더 텍스트",
    },
    onChange: {
      action: "changed",
      description: "선택 항목이 변경될 때 호출되는 핸들러",
    },
  },
} satisfies Meta<typeof SelectBox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    options: [
      "지역 내 브랜드 인지도를 높여요",
      "매출 증가를 기대할 수 있어요",
      "새로운 고객층을 확보해요",
    ],
    selectedOptions: ["지역 내 브랜드 인지도를 높여요"],
    placeholder: "협업 목적을 선택해주세요",
    onChange: fn(),
  },
};

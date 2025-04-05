import type { Meta, StoryObj } from "@storybook/react";
import SearchInput from "@/shared/ui/SearchInput";
import { fn } from "@storybook/test";

const meta = {
  title: "Input/SearchInput",
  component: SearchInput,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
SearchInput은 검색 기능을 제공하기 위한 입력 필드 컴포넌트입니다.

- 좌측에 검색 아이콘이 고정되어 있고, 입력창은 내부적으로 \`input[type="text"]\`입니다.
- 배경은 연한 회색이며, 테두리 없이 깔끔한 UI를 제공합니다.
- 전체 너비를 차지하며, 입력 시 \`onChange\` 이벤트가 호출됩니다.

\`\`\`tsx
<SearchInput
  value={searchValue}
  onChange={setSearchValue}
  placeholder="검색어를 입력하세요"
/>
\`\`\`
        `.trim(),
      },
    },
  },
  argTypes: {
    value: {
      control: "text",
      description: "입력 필드에 표시될 현재 값",
    },
    placeholder: {
      control: "text",
      description: "입력 필드에 표시될 placeholder 텍스트",
    },
    onChange: {
      action: "changed",
      description: "입력 내용이 변경될 때 호출되는 핸들러",
    },
  },
} satisfies Meta<typeof SearchInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    value: "",
    placeholder: "검색어를 입력하세요",
    onChange: fn(),
  },
};

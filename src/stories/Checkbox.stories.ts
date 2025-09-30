import Checkbox from "@/shared/ui/Checkbox";
import { Meta, StoryObj } from "@storybook/nextjs";

const meta: Meta<typeof Checkbox> = {
  title: "Shared/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
Checkbox 컴포넌트는 약관 동의, 필터링 등 다양한 곳에서 사용되는 공통 체크박스 UI입니다.

- 체크 여부는 \`isChecked\`로 제어하며,
- 비활성화 상태는 \`isDisabled\`,
- 변경 이벤트는 \`onChange(checked: boolean)\`으로 처리합니다.
- 커스텀 스타일로 체크 아이콘과 배경색이 다르게 표시됩니다.

\`\`\`tsx
<Checkbox
  isChecked={checked}
  onChange={(newChecked) => setChecked(newChecked)}
/>
\`\`\`
        `.trim(),
      },
    },
  },
  argTypes: {
    isChecked: {
      control: "boolean",
      description: "체크 상태 (true = 선택됨)",
    },
    isDisabled: {
      control: "boolean",
      description: "비활성화 상태 여부",
    },
    onChange: {
      action: "changed",
      description: "체크 상태 변경 시 호출되는 콜백 (boolean)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
  args: {
    isChecked: false,
    isDisabled: false,
  },
};

export const Checked: Story = {
  args: {
    isChecked: true,
    isDisabled: false,
  },
};

export const Disabled: Story = {
  args: {
    isChecked: false,
    isDisabled: true,
  },
};

export const DisabledChecked: Story = {
  args: {
    isChecked: true,
    isDisabled: true,
  },
};

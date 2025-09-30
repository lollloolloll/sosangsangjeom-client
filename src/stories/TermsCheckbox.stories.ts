import type { Meta, StoryObj } from "@storybook/nextjs";
import TermsCheckbox from "@/entities/auth/ui/TermsCheckbox";
import { fn } from "storybook/test";

const meta = {
  title: "Auth/TermsCheckbox",
  component: TermsCheckbox,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
약관 동의를 받기 위한 체크박스 컴포넌트입니다.

- 텍스트는 \`children\`으로 전달되며
- 체크 여부는 \`isChecked\`, 변경 이벤트는 \`onChange\`로 제어합니다.
- 오른쪽 끝에 화살표 아이콘이 포함되어 약관 상세보기용 UI로도 사용됩니다.

\`\`\`tsx
<TermsCheckbox isChecked={checked} onChange={toggle}>
  개인정보 수집 및 이용 동의
</TermsCheckbox>
\`\`\`
        `.trim(),
      },
    },
  },
  argTypes: {
    children: {
      control: "text",
      description: "체크박스 옆에 표시되는 텍스트",
    },
    isChecked: {
      control: "boolean",
      description: "체크 여부 (true일 경우 체크됨)",
    },
    onChange: {
      action: "changed",
      description: "체크 상태 변경 시 호출되는 콜백 함수",
    },
    onClick: {
      action: "clicked",
      description: "화살표 클릭 시 호출되는 클릭 함수",
    },
  },
} satisfies Meta<typeof TermsCheckbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "서비스 이용약관 동의",
    isChecked: false,
    onChange: fn(),
    onClick: fn(),
  },
};

export const Checked: Story = {
  args: {
    children: "개인정보 수집 및 이용 동의",
    isChecked: true,
    onChange: fn(),
    onClick: fn(),
  },
};

import type { Meta, StoryObj } from "@storybook/nextjs";
import SignupTitle from "@/entities/auth/ui/SignupTitle";

const meta = {
  title: "Auth/SignupTitle",
  component: SignupTitle,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
회원가입 단계에서 페이지의 제목과 설명을 함께 보여주는 컴포넌트입니다.

- \`title\`은 필수이며 강조된 굵은 텍스트로 표시됩니다.
- \`subtitle\`은 선택 항목이며, 위쪽에 일반 텍스트 스타일로 표시됩니다.
- 주로 회원가입 flow의 상단 타이틀로 사용됩니다.

\`\`\`tsx
<SignupTitle title="회원가입" />
<SignupTitle title="필수 약관에 동의해주세요." subtitle="소상상점 이용을 위해" />
\`\`\`
        `.trim(),
      },
    },
  },
  argTypes: {
    title: {
      control: "text",
      description: "굵게 강조되는 메인 타이틀 텍스트",
    },
    subtitle: {
      control: "text",
      description: "선택적인 서브 타이틀 텍스트 (위쪽에 표시됨)",
    },
    description: {
      control: "text",
      description: "선택적인 서ㄹ명 텍트 (제일 하단에 표시됨)",
    },
  },
} satisfies Meta<typeof SignupTitle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TitleOnly: Story = {
  args: {
    title: "회원가입",
  },
};

export const WithSubtitle: Story = {
  args: {
    title: "필수 약관에 동의해주세요.",
    subtitle: "소상상점 이용을 위해",
  },
};

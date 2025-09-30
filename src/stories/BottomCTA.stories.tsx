import type { Meta, StoryObj } from "@storybook/nextjs";
import BottomCTA, { mobileCtaPadding } from "@/shared/ui/button/BottomCTA";
import Button from "@/shared/ui/button/Button";
import { fn } from "storybook/test";

const meta: Meta<typeof BottomCTA> = {
  title: "Button/BottomCTA",
  component: BottomCTA,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
화면 하단에 고정되는 Call-To-Action 버튼 영역입니다.

- 모바일에서는 화면 하단에 고정되며, 데스크탑에서는 일반적인 static 요소로 동작합니다.
- 내부에 Button 컴포넌트 등을 넣어 사용합니다.
- mobileCtaPadding을 페이지 최하단에 적용하여 CTA 영역에 콘텐츠가 가려지지 않도록 할 수 있습니다.

\`\`\`tsx
<BottomCTA>
  <Button variant="primary" size="lg" onClick={...}>다음</Button>
</BottomCTA>

// 페이지 레이아웃
<div className={mobileCtaPadding}>
  ...페이지 콘텐츠...
</div>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    children: {
      control: false,
      description: "CTA 영역에 들어갈 버튼 등의 자식 요소",
    },
    desktopVariant: {
      control: "radio",
      options: ["static", "sticky"],
      description: "데스크탑 화면에서의 동작 방식",
    },
  },
  decorators: [
    (Story) => (
      <div className="h-screen bg-gray-100 relative">
        <div className={`bg-white p-4 ${mobileCtaPadding}`}>
          <p>페이지 콘텐츠가 여기에 표시됩니다.</p>
          <p>스크롤을 내려서 하단 CTA 동작을 확인하세요.</p>
        </div>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <Button variant="primary" size="lg" onClick={fn()}>
        다음
      </Button>
    ),
  },
};

export const TwoButtons: Story = {
  args: {
    children: (
      <div className="flex gap-2">
        <Button variant="secondary" size="lg" onClick={fn()}>
          이전
        </Button>
        <Button variant="primary" size="lg" onClick={fn()}>
          다음
        </Button>
      </div>
    ),
  },
};

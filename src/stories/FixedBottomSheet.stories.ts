import type { Meta, StoryObj } from "@storybook/react";
import FixedBottomSheet from "@/shared/ui/FixedBottomSheet";
import { fn } from "@storybook/test";

const meta = {
  title: "Shared/FixedBottomSheet",
  component: FixedBottomSheet,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
\`FixedBottomSheet\`은 화면 하단 1/3에 고정된 바텀 시트 컴포넌트입니다.

- 타이틀은 항상 표시되며
- 본문은 \`children\`으로 자유롭게 커스터마이징 가능합니다.
- 하단에는 좌/우 버튼 2개가 항상 고정되어 있습니다.

- 배경이 어두운 상태를 적용하려면 \`FixedBottomSheetWithBackdrop\` 을 사용하세요.

\`\`\`tsx
<FixedBottomSheet
  title="입력한 정보가 맞는지 확인해주세요."
  leftButtonLabel="다시 입력하기"
  rightButtonLabel="등록하기"
  onLeftClick={...}
  onRightClick={...}
>
  <div>본문 콘텐츠</div>
</FixedBottomSheet>
\`\`\`
        `.trim(),
      },
    },
  },
  argTypes: {
    title: {
      control: "text",
      description: "시트 최상단 제목 텍스트",
    },
    leftButtonLabel: {
      control: "text",
      description: "왼쪽 버튼 텍스트",
    },
    rightButtonLabel: {
      control: "text",
      description: "오른쪽 버튼 텍스트",
    },
    onLeftClick: {
      action: "left clicked",
      description: "왼쪽 버튼 클릭 이벤트 핸들러",
    },
    onRightClick: {
      action: "right clicked",
      description: "오른쪽 버튼 클릭 이벤트 핸들러",
    },
    children: {
      control: false,
      description: "본문으로 들어갈 ReactNode",
    },
  },
} satisfies Meta<typeof FixedBottomSheet>;

export default meta;
type Story = StoryObj<typeof FixedBottomSheet>;

export const Default: Story = {
  args: {
    title: "입력한 정보가 맞는지 확인해주세요",
    leftButtonLabel: "다시 입력하기",
    rightButtonLabel: "등록하기",
    onLeftClick: fn(),
    onRightClick: fn(),
  },
};

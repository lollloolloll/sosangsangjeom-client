import type { Meta, StoryObj } from "@storybook/nextjs";
import { fn } from "storybook/test";
import FixedBottomSheetWithBackdrop from "@/shared/ui/FixedBottomSheetWithBackdrop";

const meta: Meta<typeof FixedBottomSheetWithBackdrop> = {
  title: "Shared/FixedBottomSheetWithBackdrop",
  component: FixedBottomSheetWithBackdrop,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
화면 하단에 고정된 바텀 시트와 어두운 배경(Backdrop)을 함께 보여주는 컴포넌트입니다.

- 
FixedBottomSheet\을 래핑하여 배경 클릭 시 닫히는 기능을 추가했습니다.
- 모달처럼 사용하여 중요한 확인이나 선택을 받을 때 유용합니다.

\`\`\`tsx
<FixedBottomSheetWithBackdrop
  title=\"알림\"
  leftButtonLabel=\"취소\"
  rightButtonLabel=\"확인\"
  onLeftClick={handleCancel}
  onRightClick={handleConfirm}
  onClose={handleClose}
>
  <p>이 작업을 정말 수행하시겠습니까?</p>
</FixedBottomSheetWithBackdrop>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    title: {
      control: "text",
      description: "시트 최상단 제목",
    },
    children: {
      control: "text",
      description: "시트 본문에 들어갈 내용",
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
      description: "왼쪽 버튼 클릭 핸들러",
    },
    onRightClick: {
      action: "right clicked",
      description: "오른쪽 버튼 클릭 핸들러",
    },
    onClose: {
      action: "closed",
      description: "배경(Backdrop) 클릭 시 호출되는 핸들러",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "입력한 정보가 맞는지 확인해주세요",
    children: "여기에 본문 내용이 들어갑니다.",
    leftButtonLabel: "다시 입력",
    rightButtonLabel: "등록하기",
    onLeftClick: fn(),
    onRightClick: fn(),
    onClose: fn(),
  },
};

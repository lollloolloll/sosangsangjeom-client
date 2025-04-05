import Button from "@/shared/ui/button/Button";
import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import TestIcon from "@icons/gnb/home.svg";

const meta: Meta<typeof Button> = {
  title: "Button/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
Button 컴포넌트는 variant에 따라 다양한 스타일과 기능을 제공하는 공통 버튼입니다.

### ✅ 지원되는 variant
- \`primary\`: 강조 버튼 (주요 CTA)
- \`secondary\`: 보조 버튼
- \`check\`: 좌측 체크박스와 함께 쓰이는 버튼
- \`icon\`: 텍스트와 아이콘 조합 버튼

### ✨ 사용 예시
\`\`\`tsx
<Button variant="primary" onClick={handleClick}>
  등록하기
</Button>

<Button variant="icon" icon={MyIcon} iconPosition="left">
  아이콘 버튼
</Button>

<Button variant="check" isChecked>
  약관 동의
</Button>
\`\`\`
        `.trim(),
      },
    },
  },
  argTypes: {
    children: { control: "text", description: "버튼 내부 텍스트" },
    variant: {
      control: "radio",
      options: ["primary", "secondary", "icon", "check"],
      description: "버튼 스타일 종류",
    },
    onClick: { action: "clicked", description: "버튼 클릭 이벤트" },
    isDisabled: {
      control: "boolean",
      description: "비활성화 여부",
    },
    size: {
      control: "radio",
      options: ["sm", "md", "lg"],
      description: "버튼 크기 (primary, secondary 전용)",
    },
    icon: {
      control: false,
      description: "아이콘 컴포넌트 (icon variant 전용)",
    },
    iconPosition: {
      control: "radio",
      options: ["left", "right"],
      description: "아이콘 위치 (icon variant 전용)",
    },
    isSelected: {
      control: "boolean",
      description: "선택 상태 (icon variant 전용)",
    },
    isChecked: {
      control: "boolean",
      description: "체크 여부 (check variant 전용)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

// ────────────────────── Primary
export const Primary: Story = {
  args: {
    children: "등록하기",
    variant: "primary",
    onClick: fn(),
    isDisabled: false,
    size: "lg",
  },
};

export const PrimaryIsDisabled: Story = {
  args: {
    ...Primary.args,
    isDisabled: true,
  },
};

// ────────────────────── Secondary
export const Secondary: Story = {
  args: {
    children: "다시 입력하기",
    variant: "secondary",
    onClick: fn(),
    isDisabled: false,
    size: "lg",
  },
};

export const SecondaryIsDisabled: Story = {
  args: {
    ...Secondary.args,
    isDisabled: true,
  },
};

// ────────────────────── Check
export const Check: Story = {
  args: {
    children: "필수 약관 모두 동의",
    variant: "check",
    onClick: fn(),
    isDisabled: false,
    isChecked: false,
  },
};

export const CheckIsChecked: Story = {
  args: {
    ...Check.args,
    isChecked: true,
  },
};

export const CheckIsDisabled: Story = {
  args: {
    ...Check.args,
    isDisabled: true,
  },
};

// ────────────────────── Icon
export const IconLeft: Story = {
  args: {
    children: "아이콘 왼쪽",
    variant: "icon",
    icon: TestIcon,
    iconPosition: "left",
    onClick: fn(),
    isSelected: false,
  },
};

export const IconRight: Story = {
  args: {
    children: "아이콘 오른쪽",
    variant: "icon",
    icon: TestIcon,
    iconPosition: "right",
    onClick: fn(),
    isSelected: false,
  },
};

export const IconIsSelected: Story = {
  args: {
    ...IconRight.args,
    isSelected: true,
  },
};

export const IconIsDisabled: Story = {
  args: {
    ...IconRight.args,
    isDisabled: true,
  },
};

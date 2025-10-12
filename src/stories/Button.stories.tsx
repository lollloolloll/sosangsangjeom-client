import Button from "@/shared/ui/button/Button";
import type { Meta, StoryObj } from "@storybook/nextjs";
import { fn } from "storybook/test";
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
공통 Button 컴포넌트입니다. variant, 아이콘 여부, 상태 값에 따라 다양한 스타일을 지원합니다.

### variant 종류
- \`primary\`: 기본 CTA (녹색 배경)
- \`secondary\`: 서브 CTA (연한 녹색 배경)
- \`default\`: 기본 스타일 (흰 배경, 녹색 테두리)
- \`check\`: 체크박스 포함 버튼
- \`icon\`: 아이콘 포함 버튼

### 예시
\`\`\`tsx
<Button variant="primary">등록</Button>
<Button variant="secondary">서브 액션</Button>
<Button variant="default">기본 버튼</Button>
<Button variant="icon" icon={Home} iconPosition="left">홈</Button>
<Button variant="check" isChecked>동의</Button>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    children: { control: "text", description: "버튼 내부 텍스트" },
    variant: {
      control: "radio",
      options: ["primary", "secondary", "default", "icon", "check"],
      description: "버튼 스타일 종류",
    },
    onClick: { action: "clicked", description: "버튼 클릭 핸들러" },
    isDisabled: { control: "boolean", description: "비활성화 여부" },
    size: {
      control: "radio",
      options: ["sm", "md", "lg"],
      description: "버튼 크기 (primary, secondary 전용)",
    },
    isRounded: {
      control: "boolean",
      description: "모서리 둥글게 (primary, secondary 전용)",
    },
    icon: {
      control: false,
      description: "아이콘 컴포넌트 (icon 전용)",
    },
    iconPosition: {
      control: "radio",
      options: ["left", "right"],
      description: "아이콘 위치 (icon 전용)",
    },
    isSelected: {
      control: "boolean",
      description: "선택 상태 (icon 전용)",
    },
    isChecked: {
      control: "boolean",
      description: "체크 여부 (check 전용)",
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
    isRounded: false,
  },
};

export const PrimaryIsDisabled: Story = {
  args: {
    ...Primary.args,
    size: "lg",
    isDisabled: true,
  },
};

export const PrimaryRounded: Story = {
  args: {
    ...Primary.args,
    size: "lg",
    isRounded: true,
  },
};

export const PrimaryRoundedIsDisabled: Story = {
  args: {
    ...Primary.args,
    size: "lg",
    isRounded: true,
    isDisabled: true,
  },
};

// ────────────────────── Secondary
export const Secondary: Story = {
  args: {
    children: "서브 액션",
    variant: "secondary",
    onClick: fn(),
    isDisabled: false,
    size: "lg",
    isRounded: false,
  },
};

export const SecondaryRounded: Story = {
  args: {
    ...Secondary.args,
    size: "lg",
    isRounded: true,
  },
};

export const SecondaryDisabled: Story = {
  args: {
    ...Secondary.args,
    size: "lg",
    isDisabled: true,
  },
};

// ────────────────────── Default
export const Default: Story = {
  args: {
    children: "기본 버튼",
    variant: "default",
    onClick: fn(),
    isDisabled: false,
    size: "lg",
    isRounded: false,
  },
};

export const DefaultRounded: Story = {
  args: {
    ...Default.args,
    size: "lg",
    isRounded: true,
  },
};

export const DefaultDisabled: Story = {
  args: {
    ...Default.args,
    size: "lg",
    isDisabled: true,
  },
};

// ────────────────────── Check
export const Check: Story = {
  args: {
    children: "필수 약관 동의",
    variant: "check",
    onClick: fn(),
    isDisabled: false,
    isChecked: false,
  },
};

export const CheckChecked: Story = {
  args: {
    ...Check.args,
    isChecked: true,
  },
};

export const CheckDisabled: Story = {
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

export const IconSelected: Story = {
  args: {
    ...IconRight.args,
    isSelected: true,
  },
};

export const IconDisabled: Story = {
  args: {
    ...IconRight.args,
    isDisabled: true,
  },
};

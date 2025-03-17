import Button from "@/shared/ui/button/Button";
import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import TestIcon from "@icons/gnb/home.svg"

const meta = {
  title: "Button/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-[360px]">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    children: { control: "text", description: "버튼 내부 텍스트" },
    variant: { control: "radio", options: ["primary", "secondary", "icon", "check"], description: "버튼 종류" },
    onClick: { action: "clicked", description: "버튼 클릭 이벤트" },

    isDisabled: { control: "boolean", description: "버튼 비활성화 여부" },
    size: { control: "radio", options: ["sm", "md", "lg"], description: "버튼 사이즈 (primary, secondary variant)" },
    icon: { control: false, description: "버튼 내부 아이콘 (icon variant)" },
    iconPosition: { control: "radio", options: ["left", "right"], description: "버튼 내부 아이콘 위치 (icon variant)" },
    isSelected: { control: "boolean", description: "버튼 선택 여부 (icon variant)" },
    isChecked: { control: "boolean", description: "체크박스 체크 여부 (check variant)" },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof Button>;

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
    children: "등록하기",
    variant: "primary",
    onClick: fn(),
    isDisabled: true,
    size: "lg",
  },
};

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
    children: "다시 입력하기",
    variant: "secondary",
    onClick: fn(),
    isDisabled: true,
    size: "lg",
  },
};

export const Check: Story = {
  args: {
    children: "필수 약관 모두 동의",
    variant: "check",
    onClick: fn(),
    isDisabled: false,
    isChecked: false,
  },
};

export const CheckIsDisabled: Story = {
  args: {
    children: "필수 약관 모두 동의",
    variant: "check",
    onClick: fn(),
    isDisabled: true,
    isChecked: false,
  },
};

export const CheckIsChecked: Story = {
  args: {
    children: "필수 약관 모두 동의",
    variant: "check",
    onClick: fn(),
    isDisabled: false,
    isChecked: true,
  },
};

export const IconLeft: Story = {
  args: {
    children: "Button with Icon",
    variant: "icon",
    onClick: fn(),
    isDisabled: false,
    icon: TestIcon,
    iconPosition: "left",
    isSelected: false,
  },
};

export const IconRight: Story = {
  args: {
    children: "Button with Icon",
    variant: "icon",
    onClick: fn(),
    isDisabled: false,
    icon: TestIcon,
    iconPosition: "right",
    isSelected: false,
  },
};

export const IconIsDisabled: Story = {
  args: {
    children: "Button with Icon",
    variant: "icon",
    onClick: fn(),
    isDisabled: true,
    icon: TestIcon,
    iconPosition: "right",
    isSelected: false,
  },
};

export const IconIsSelected: Story = {
  args: {
    children: "Button with Icon",
    variant: "icon",
    onClick: fn(),
    isDisabled: false,
    icon: TestIcon,
    iconPosition: "right",
    isSelected: true,
  },
};


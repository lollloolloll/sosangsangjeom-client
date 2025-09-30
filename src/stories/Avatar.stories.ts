import Avatar from "@/shared/ui/Avatar";
import { Meta, StoryObj } from "@storybook/nextjs";

const meta: Meta<typeof Avatar> = {
  title: "Shared/Avatar",
  component: Avatar,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
**Avatar 컴포넌트**는 유저 또는 상점(Store)을 구분하는 대표 아이콘 컴포넌트입니다.

- \`type\`에 따라 사용자 또는 상점 아이콘을 표시합니다.
- \`size\`에 따라 sm, md, lg 크기를 설정할 수 있습니다.
- \`isSelected\`가 true일 경우 강조된 색상으로 표시됩니다.

\`\`\`tsx
<Avatar type="user" size="md" isSelected />
<Avatar type="store" size="lg" />
\`\`\`
        `.trim(),
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: { type: "radio" },
      options: ["store", "user"],
      description: "아바타 유형 ('store' 또는 'user')",
    },
    size: {
      control: "radio",
      options: ["sm", "md", "lg"],
      description: "아바타 크기",
    },
    isSelected: {
      control: "boolean",
      description: "선택 상태일 경우 강조 색상 적용",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const UserLarge: Story = {
  args: {
    type: "user",
    size: "lg",
    isSelected: true,
  },
};

export const UserMedium: Story = {
  args: {
    type: "user",
    size: "md",
    isSelected: false,
  },
};

export const UserSmall: Story = {
  args: {
    type: "user",
    size: "sm",
    isSelected: false,
  },
};

export const StoreLarge: Story = {
  args: {
    type: "store",
    size: "lg",
    isSelected: true,
  },
};

export const StoreMedium: Story = {
  args: {
    type: "store",
    size: "md",
    isSelected: false,
  },
};

export const StoreSmall: Story = {
  args: {
    type: "store",
    size: "sm",
    isSelected: false,
  },
};

import { Meta, StoryObj } from "@storybook/nextjs";
import Tag from "@/shared/ui/Tag";

const meta = {
  title: "Shared/Tag",
  component: Tag,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
텍스트 정보를 시각적으로 강조하거나 구분할 때 사용하는 태그 컴포넌트입니다.

- 색상(\`color\`)과 강조 스타일(\`variant\`)을 조합해 다양한 상태를 표현할 수 있습니다.
- 사용자가 전달한 텍스트는 \`children\`으로 렌더링되며, 내용이 길 경우 자동으로 너비에 맞게 줄바꿈 없이 처리됩니다.

\`\`\`tsx
<Tag color="green" variant="default">소상공인</Tag>
<Tag color="red" variant="emphasized">마감임박</Tag>
\`\`\`
        `.trim(),
      },
    },
  },
  argTypes: {
    children: {
      control: "text",
      description: "태그 내부에 표시할 텍스트",
    },
    variant: {
      control: "radio",
      options: ["default", "emphasized"],
      description: "텍스트 강조 스타일",
    },
    color: {
      control: "radio",
      options: ["gray", "green", "red"],
      description: "태그 배경 및 텍스트 색상 조합",
    },
  },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "소상공인",
    variant: "default",
    color: "green",
  },
};

export const Emphasized: Story = {
  args: {
    children: "소상공인",
    variant: "emphasized",
    color: "red",
  },
};

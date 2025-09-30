import type { Meta, StoryObj } from "@storybook/nextjs";
import Thumbnail from "@/shared/ui/Thumbnail";

const meta: Meta<typeof Thumbnail> = {
  title: "Shared/Thumbnail",
  component: Thumbnail,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
이미지 썸네일을 표시하는 컴포넌트입니다.

- \`src\`가 없을 경우 "No Image" 텍스트를 표시합니다.
- \`aspectRatio\`를 통해 다양한 비율(16:9, 1:1 등)을 지원합니다.
- \`fullWidth\`를 true로 설정하면 부모 컨테이너 너비에 꽉 채워집니다.

\`\`\`tsx
<Thumbnail src="/images/thumb.jpg" alt="썸네일" aspectRatio="1/1" />
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    src: {
      control: "text",
      description: "이미지 URL",
    },
    alt: {
      control: "text",
      description: "이미지 대체 텍스트",
    },
    fullWidth: {
      control: "boolean",
      description: "부모 컨테이너 너비에 100% 채울지 여부",
    },
    aspectRatio: {
      control: "text",
      description: "이미지 비율 (예: '16/9', '1/1')",
    },
    className: {
      control: "text",
      description: "추가적인 Tailwind CSS 클래스",
    },
  },
  decorators: [
    (Story) => (
      <div className="w-64">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    src: "https://placehold.co/600x400/png",
    alt: "기본 썸네일",
    fullWidth: true,
    aspectRatio: "16/9",
  },
};

export const Square: Story = {
  args: {
    src: "https://placehold.co/400x400/png",
    alt: "정사각형 썸네일",
    fullWidth: true,
    aspectRatio: "1/1",
  },
};

export const NoImage: Story = {
  args: {
    src: null,
    alt: "이미지 없음",
    fullWidth: true,
    aspectRatio: "16/9",
  },
};

export const FixedSize: Story = {
  name: "Fixed Size (Not Full Width)",
  args: {
    src: "https://placehold.co/72x72/png",
    alt: "고정 크기 썸네일",
    fullWidth: false,
    className: "w-24 h-24",
  },
};
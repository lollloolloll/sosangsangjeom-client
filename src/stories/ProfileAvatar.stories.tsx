import type { Meta, StoryObj } from "@storybook/nextjs";
import ProfileAvatar from "@/shared/ui/ProfileAvatar";

const meta: Meta<typeof ProfileAvatar> = {
  title: "Shared/ProfileAvatar",
  component: ProfileAvatar,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
URL을 받아 원형 프로필 이미지를 표시하는 컴포넌트입니다.

- 
size
 prop을 통해 xs, s, m, l 네 가지 크기를 지원합니다.
- 이미지가 로드되기 전에는 회색 배경을 표시합니다.

\`\`\`tsx
<ProfileAvatar url="/path/to/image.jpg" size="l" alt="프로필" />
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    url: {
      control: "text",
      description: "표시할 이미지의 URL",
    },
    size: {
      control: "select",
      options: ["xs", "s", "m", "l"],
      description: "아바타 크기",
    },
    alt: {
      control: "text",
      description: "이미지의 대체 텍스트",
    },
    className: {
      control: "text",
      description: "추가적인 Tailwind CSS 클래스",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const ExtraSmall: Story = {
  args: {
    url: "https://placehold.co/24x24/png",
    size: "xs",
    alt: "Extra Small Avatar",
  },
};

export const Small: Story = {
  args: {
    url: "https://placehold.co/32x32/png",
    size: "s",
    alt: "Small Avatar",
  },
};

export const Medium: Story = {
  args: {
    url: "https://placehold.co/48x48/png",
    size: "m",
    alt: "Medium Avatar",
  },
};

export const Large: Story = {
  args: {
    url: "https://placehold.co/64x64/png",
    size: "l",
    alt: "Large Avatar",
  },
};

import type { Meta, StoryObj } from "@storybook/nextjs";
import LinkListItem from "@/shared/ui/LinkListItem";

const meta: Meta<typeof LinkListItem> = {
  title: "Shared/LinkListItem",
  component: LinkListItem,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
페이지 이동을 위한 링크 아이템 컴포넌트입니다.

- 텍스트와 오른쪽 화살표 아이콘으로 구성됩니다.
- 마이페이지의 메뉴 목록 등에서 사용됩니다.

\`\`\`tsx
<LinkListItem href="/mypage/settings" title="설정" />
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    href: {
      control: "text",
      description: "이동할 경로",
    },
    title: {
      control: "text",
      description: "링크 텍스트",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    href: "#",
    title: "공지사항",
  },
};


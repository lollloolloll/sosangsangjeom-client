import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import BannerItem from "@/shared/ui/BannerItem";

const meta: Meta<typeof BannerItem> = {
  title: "Shared/BannerItem",
  component: BannerItem,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
배너 리스트에 들어가는 개별 배너 아이템 컴포넌트입니다.

- 배경 이미지, 제목, 내용을 표시합니다.
- 이미지가 없을 경우 기본 이미지가 표시됩니다.
- 클릭 시 지정된 동작을 수행합니다.

\`\`\`tsx
<BannerItem
  imageUrl="/images/banner.jpg"
  title="특별 이벤트"
  content="놓치지 마세요!"
  onClick={handleClick}
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    imageUrl: {
      control: "text",
      description: "배너 이미지 URL",
    },
    title: {
      control: "text",
      description: "배너 제목",
    },
    content: {
      control: "text",
      description: "배너 내용",
    },
    onClick: {
      action: "clicked",
      description: "배너 클릭 이벤트 핸들러",
    },
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    imageUrl: "https://placehold.co/320x156/png",
    title: "소상상점 오픈!",
    content: "지금 바로 새로운 협업을 찾아보세요",
    onClick: fn(),
  },
};

export const NoImage: Story = {
  args: {
    title: "이미지 없는 배너",
    content: "기본 이미지가 표시됩니다.",
    onClick: fn(),
  },
};

export const TitleOnly: Story = {
  args: {
    imageUrl: "https://placehold.co/320x156/png",
    title: "타이틀만 있는 배너",
    onClick: fn(),
  },
};

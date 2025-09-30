import type { Meta, StoryObj } from "@storybook/nextjs";
import BannerList from "@/widgets/banner/ui/BannerList";

const meta: Meta<typeof BannerList> = {
  title: "Widgets/BannerList",
  component: BannerList,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
좌우로 스크롤 가능한 배너 리스트 컴포넌트입니다.  
- 각 배너는 **이미지 하나만 표시**됩니다.
- 하단에는 현재 배너 위치를 보여주는 **페이지네이션 UI**가 함께 제공됩니다.
- 자동으로 4초마다 다음 배너로 전환되며, 맥락형 UI로 현재 중심 배너 좌우에 일부가 노출됩니다.

\`\`\`tsx
<BannerList
  banners={[
    { imageUrl: "https://images.unsplash.com/photo-1", onClick: () => {} },
    { imageUrl: "https://images.unsplash.com/photo-2", onClick: () => {} },
    { imageUrl: "https://images.unsplash.com/photo-3", onClick: () => {} },
  ]}
/>
\`\`\`
        `.trim(),
      },
    },
  },
  argTypes: {
    banners: {
      control: "object",
      description: "배너 이미지 URL 배열과 클릭 시 이동할 url주소",
    },
  },
};

export default meta;
type Story = StoryObj<typeof BannerList>;

export const Default: Story = {
  args: {
    banners: [
      {
        imageUrl:
          "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
        onClick: () => {},
      },
      {
        imageUrl:
          "https://images.unsplash.com/photo-1542038784456-1ea8e935640e",
        onClick: () => {},
      },
      {
        imageUrl:
          "https://images.unsplash.com/photo-1506784983877-45594efa4cbe",
        onClick: () => {},
      },
    ],
  },
};

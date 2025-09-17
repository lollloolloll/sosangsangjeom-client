import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import CollaborationRecommendedCard from "@/entities/collaboration/ui/CollaborationRecommendedCard";

const meta: Meta<typeof CollaborationRecommendedCard> = {
  title: "Collaboration/CollaborationRecommendedCard",
  component: CollaborationRecommendedCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
추천 협업 정보를 보여주는 카드 컴포넌트입니다.

- 썸네일, 제목, 주최 상점 정보, 참여자 아바타를 표시합니다.
- 주로 협업 상세 페이지 하단 추천 목록 등에 사용됩니다.

\`tsx
<CollaborationRecommendedCard
  thumbnail="/images/thumb.jpg"
  title="여름맞이 쿨링 이벤트"
  requestStoreAddress="서울 성동구"
  requestStoreCategory="음료"
  participantThumbnailUrls={["/path/to/avatar.jpg"]}
  participantCount={3}
  onClick={handleClick}
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    thumbnail: {
      control: "text",
      description: "썸네일 이미지 URL",
    },
    title: {
      control: "text",
      description: "협업 제목",
    },
    requestStoreAddress: {
      control: "text",
      description: "주최 상점 주소",
    },
    requestStoreCategory: {
      control: "text",
      description: "주최 상점 카테고리",
    },
    participantThumbnailUrls: {
      control: "object",
      description: "참여자 썸네일 URL 배열",
    },
    participantCount: {
      control: "number",
      description: "총 참여자 수",
    },
    onClick: {
      action: "clicked",
      description: "카드 클릭 이벤트 핸들러",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleUrls = [
  "https://placehold.co/24x24/E98478/FFFFFF/png",
  "https://placehold.co/24x24/78E98A/FFFFFF/png",
];

export const Default: Story = {
  args: {
    thumbnail: "https://placehold.co/160x90/png",
    title: "여름맞이 쿨링 이벤트",
    requestStoreAddress: "서울 성동구",
    requestStoreCategory: "음료",
    participantThumbnailUrls: sampleUrls,
    participantCount: 3,
    onClick: fn(),
  },
};

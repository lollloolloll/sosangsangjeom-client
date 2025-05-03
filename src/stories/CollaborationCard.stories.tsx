import type { Meta, StoryObj } from "@storybook/react";
import CollaborationCard from "@/entities/collaboration/ui/CollaborationCard";
import { fn } from "@storybook/test";

const meta = {
  title: "Collaboration/CollaborationCard",
  component: CollaborationCard,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
지역 소상공인 간의 협업 정보를 카드 형태로 보여주는 컴포넌트입니다.

- 상점 썸네일, 참여 상점 썸네일, 상점 이름, 협업 제목, 설명, 카테고리, 참여자 수, 찜 버튼으로 구성됩니다.
- \`onLikeToggle\` 함수로 찜 상태를 변경할 수 있습니다.

\`\`\`tsx
<CollaborationCard
  storeThumbnailUrls={[
    "/images/store1.jpg",
    "/images/store2.jpg"
  ]}
  participantThumbnailUrls={[
    "/images/partner1.jpg",
    "/images/partner2.jpg",
    "/images/partner3.jpg",
  ]}
  tag={["인기", "할인"]}
  storename="감성카페"
  title="방학동 감성카페 × 꽃집 콜라보"
  description="커피 주문 시 드라이플라워 무료 제공! 특별한 날을 만들어보세요."
  category={["카페", "꽃집", "이벤트"]}
  region="서울"
  liked={true}
  participant={12}
  onLikeToggle={handleLike}
/>
\`\`\`
        `.trim(),
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="px-4 bg-white max-w-md mx-auto">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    // --- 배열 타입 Props ---
    storeThumbnailUrls: {
      control: "object", // 배열/객체 편집에 용이한 컨트롤
      description: "상점 썸네일 이미지 URL 배열",
      defaultValue: [], // 기본값 명시
    },
    participantThumbnailUrls: {
      control: "object",
      description: "참여 상점 썸네일 이미지 URL 배열",
      defaultValue: [],
    },
    tag: {
      control: "object",
      description: "표시할 태그 문자열 배열",
      defaultValue: [],
    },
    category: {
      control: "object",
      description: "협업 카테고리 문자열 배열",
      defaultValue: [],
    },
    // --- 단일 값 Props ---
    region:{
      control:"text",
      description:"지역 이름",
    },
    storename: {
      control: "text",
      description: "상점 이름",
    },
    title: {
      control: "text",
      description: "협업 제목",
    },
    description: {
      control: "text",
      description: "협업 상세 설명",
    },
    liked: {
      control: "boolean",
      description: "찜 상태 여부 (true일 때 강조 표시)",
    },
    participant: {
      control: { type: "number", min: 0 }, // 최소값 설정
      description: "참여한 소상공인 수",
    },
    onLikeToggle: {
      action: "clicked", // 'clicked' 대신 'toggled'가 의미상 더 적합할 수 있음
      description: "찜 버튼 클릭 시 호출되는 핸들러 함수",
    },
  },
} satisfies Meta<typeof CollaborationCard>;

export default meta;

export const Default: StoryObj<typeof CollaborationCard> = {
  args: {
    storeThumbnailUrls: ["","",""],
    participantThumbnailUrls: ["","",""],
    tag:["모집중","공동할인","테스트트"],
    storename: "감성카페",
    title: "방학동 감성카페 × 꽃집 콜라보",
    description: "커피 주문 시 드라이플라워 무료 제공",
    region:"서울",
    category: ["카페","꽃집","이벤트트"],
    liked: true,
    participant: 12,
    onLikeToggle: fn(),
  },
};

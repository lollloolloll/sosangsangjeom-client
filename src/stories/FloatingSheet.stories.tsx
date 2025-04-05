import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import FloatingSheet from "@/widgets/floatingSheet/ui/FloatingSheet";
import CollaborationItemList from "@/entities/collaboration/ui/CollaborationItemList";
import { fn } from "@storybook/test";

const meta = {
  title: "Widgets/FloatingSheet",
  component: FloatingSheet,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
FloatingSheet은 하단에서 등장하는 모달형 시트 컴포넌트입니다.

- 기본적으로 화면 하단 1/3 높이로 노출되며, 사용자의 터치 제스처에 따라 전체 화면 또는 최소 상태로 전환됩니다.
- 상단에는 위치 정보를 표시하는 \`Header (variant="floating")\`가 포함되어 있으며, 정렬을 위한 Chip 버튼도 표시됩니다.
- 내부 콘텐츠는 \`children\`으로 받아 자유롭게 구성할 수 있습니다.
- 사용자의 스와이프(모바일) 또는 backdrop 클릭으로 상태를 전환합니다.

\`\`\`tsx
<FloatingSheet location="도봉구" onHeaderSortClick={handleSort}>
  <CollaborationItemList items={...} onToggleLike={...} />
</FloatingSheet>
\`\`\`
        `.trim(),
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-full h-screen bg-gray-200">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    location: {
      control: "text",
      description: "Header에 표시할 위치 텍스트",
    },
    onHeaderSortClick: {
      action: "clicked",
      description: "정렬 Chip 클릭 이벤트 핸들러",
    },
    children: {
      control: false,
      description: "시트 내부에 표시할 콘텐츠",
    },
  },
} satisfies Meta<typeof FloatingSheet>;

export default meta;
type Story = StoryObj<typeof FloatingSheet>;

const mockItems = [
  {
    title: "방학동 감성카페 × 꽃집 콜라보",
    description: "커피 주문 시 드라이플라워 무료 제공",
    category: "카페",
    distance: "도보 3분",
    coupon: "음료 1+1 쿠폰",
    liked: true,
  },
  {
    title: "쌍문동 떡집 × 일러스트 작가 협업",
    description: "전통 간식과 일러스트 굿즈 세트 판매",
    category: "디저트",
    distance: "도보 5분",
    coupon: "일러스트 스티커 증정",
    liked: false,
  },
  {
    title: "도봉산 등산용품점 × 현지 카페",
    description: "등산객 대상 할인 프로모션 진행 중",
    category: "아웃도어",
    distance: "도보 2분",
    coupon: "등산 인증 시 10% 할인",
    liked: false,
  },
];

export const Default: Story = {
  render: () => {
    const [items, setItems] = useState(mockItems);

    return (
      <FloatingSheet location="도봉구 방학동 13주변" onHeaderSortClick={fn()}>
        <CollaborationItemList
          items={items}
          onToggleLike={(index) =>
            setItems((prev) =>
              prev.map((item, i) =>
                i === index ? { ...item, liked: !item.liked } : item
              )
            )
          }
        />
      </FloatingSheet>
    );
  },
};

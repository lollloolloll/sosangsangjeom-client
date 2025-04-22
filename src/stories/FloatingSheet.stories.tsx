import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import FloatingSheet from "@/widgets/floatingSheet/ui/FloatingSheet";
import { fn } from "@storybook/test";
import DetailedStoreListItem from "@/entities/store/ui/DetailedStoreListItem";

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
- Header에는 위치 정보가 포함되며, 내부에 자유롭게 리스트 형태의 컴포넌트를 배치할 수 있습니다.
- 이 예제에서는 DetailedStoreListItem을 반복 렌더링하여 구성합니다.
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
} satisfies Meta<typeof FloatingSheet>;

export default meta;
type Story = StoryObj<typeof FloatingSheet>;

// 샘플 데이터
const mockItems = [
  {
    storeId: 1,
    thumbnailUrl: "https://placehold.co/600x400/png",
    name: "방학동 감성카페 × 꽃집 콜라보",
    description: "커피 주문 시 드라이플라워 무료 제공",
    category: "카페",
    distance: "도보 3분",
    coupon: "음료 1+1 쿠폰",
    liked: true,
  },
  {
    storeId: 2,
    thumbnailUrl: "https://placehold.co/600x400/png",
    name: "쌍문동 떡집 × 일러스트 작가 협업",
    description: "전통 간식과 일러스트 굿즈 세트 판매",
    category: "디저트",
    distance: "도보 5분",
    coupon: "일러스트 스티커 증정",
    liked: false,
  },
  {
    storeId: 3,
    thumbnailUrl: "https://placehold.co/600x400/png",
    name: "도봉산 등산용품점 × 현지 카페",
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
        <div className="flex flex-col divide-y divide-gray-300">
          {items.map((item, index) => (
            <DetailedStoreListItem
              key={item.storeId}
              storeId={item.storeId}
              thumbnailUrl={item.thumbnailUrl}
              name={item.name}
              description={item.description}
              category={item.category}
              distance={item.distance}
              coupon={item.coupon}
              liked={item.liked}
              onLikeToggle={() =>
                setItems((prev) =>
                  prev.map((v, i) =>
                    i === index ? { ...v, liked: !v.liked } : v
                  )
                )
              }
            />
          ))}
        </div>
      </FloatingSheet>
    );
  },
};

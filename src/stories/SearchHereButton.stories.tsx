import type { Meta, StoryObj } from "@storybook/nextjs";
import { fn } from "storybook/test";
import SearchHereButton from "@/entities/map/ui/SearchHereButton";
import { useState } from "react";

const meta: Meta<typeof SearchHereButton> = {
  title: "Map/SearchHereButton",
  component: SearchHereButton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
지도 위에서 '현 지도에서 검색' 기능을 수행하는 버튼입니다.

- 지도 중앙에 위치하며, 클릭 시 현재 지도 영역을 기준으로 재검색을 요청합니다.
- 버튼 클릭 시 검색을 실행하고 지도 이동 상태를 초기화합니다.

\`\`\`tsx
<SearchHereButton
  onClick={handleSearch}
  setIsMapMoved={setIsMapMoved}
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    onClick: {
      action: "searched",
      description: "검색 버튼 클릭 시 실행되는 함수",
    },
    setIsMapMoved: {
      control: false,
      description: "지도 이동 상태를 변경하는 함수",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [, setIsMapMoved] = useState(true);

    return (
      <div className="relative w-96 h-80 bg-gray-200 rounded-lg overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center">
          <p className="text-gray-600 text-sm">지도 영역 (모의)</p>
        </div>
        <SearchHereButton onClick={fn()} setIsMapMoved={setIsMapMoved} />
      </div>
    );
  },
};

export const Interactive: Story = {
  render: () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [isMapMoved, setIsMapMoved] = useState(true);
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [searchCount, setSearchCount] = useState(0);

    const handleSearch = () => {
      setSearchCount((prev) => prev + 1);
      console.log("검색 실행됨:", searchCount + 1);
    };

    return (
      <div className="relative w-96 h-80 bg-gray-200 rounded-lg overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-purple-100 flex flex-col items-center justify-center gap-2">
          <p className="text-gray-600 text-sm">지도 영역 (인터랙티브)</p>
          <p className="text-gray-500 text-xs">검색 횟수: {searchCount}</p>
          <p className="text-gray-500 text-xs">
            지도 이동 상태: {isMapMoved ? "이동됨" : "고정"}
          </p>
        </div>
        {isMapMoved && (
          <SearchHereButton
            onClick={handleSearch}
            setIsMapMoved={setIsMapMoved}
          />
        )}
        <button
          onClick={() => setIsMapMoved(true)}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-white rounded-lg text-sm shadow-md"
        >
          지도 이동 시뮬레이션
        </button>
      </div>
    );
  },
};

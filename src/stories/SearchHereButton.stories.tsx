import type { Meta, StoryObj } from "@storybook/nextjs";
import { fn } from "storybook/test";
import SearchHereButton from "@/entities/map/ui/SearchHereButton";
import { useRef, useState } from "react";

// Types for mock Naver Maps API
interface MockMarkerOptions {
  position: { lat: () => number; lng: () => number };
  map: unknown;
  title: string;
}

// Mock Naver Maps API for Storybook
if (typeof window !== "undefined") {
  // Mock the global naver object
  (window as unknown as { naver: unknown }).naver = {
    maps: {
      Map: function () {
        return {
          getCenter: () => ({ lat: () => 37.5665, lng: () => 126.978 }),
        };
      },
      Marker: function (options: MockMarkerOptions) {
        return {
          setMap: fn(),
          setPosition: fn(),
          position: options.position,
          map: options.map,
          title: options.title,
        };
      },
      LatLng: function (lat: number, lng: number) {
        return { lat: () => lat, lng: () => lng };
      },
    },
  };
}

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
- Naver Maps API와 연동되어 동작합니다.
- 버튼 클릭 시 지도 중심에 마커를 표시하고 검색을 실행합니다.

\`\`\`tsx
<SearchHereButton
  map={mapObject}
  centerMarker={centerMarker}
  setCenterMarker={setCenterMarker}
  setIsMapMoved={setIsMapMoved}
  onSearch={handleSearch}
  userMarkerRef={userMarkerRef}
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    map: {
      control: false,
      description: "Naver Maps 인스턴스",
    },
    centerMarker: {
      control: false,
      description: "중심 위치 마커 객체",
    },
    setCenterMarker: {
      control: false,
      description: "중심 마커 상태 설정 함수",
    },
    setIsMapMoved: {
      control: false,
      description: "지도 이동 상태 설정 함수",
    },
    onSearch: {
      action: "searched",
      description: "검색 실행 시 호출되는 핸들러",
    },
    userMarkerRef: {
      control: false,
      description: "사용자 마커 참조 객체",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [map] = useState<naver.maps.Map | null>(() => {
      if (
        typeof window !== "undefined" &&
        (
          window as unknown as {
            naver?: { maps?: { Map?: new () => naver.maps.Map } };
          }
        ).naver
      ) {
        const naverWindow = window as unknown as {
          naver: { maps: { Map: new () => naver.maps.Map } };
        };
        return new naverWindow.naver.maps.Map();
      }
      return null;
    });

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [centerMarker, setCenterMarker] = useState<naver.maps.Marker | null>(
      null
    );

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [, setIsMapMoved] = useState(true);

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const userMarkerRef = useRef<naver.maps.Marker | null>(null);

    return (
      <div className="relative w-96 h-80 bg-gray-200 rounded-lg overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center">
          <p className="text-gray-600 text-sm">지도 영역 (모의)</p>
        </div>
        <SearchHereButton
          map={map}
          centerMarker={centerMarker}
          setCenterMarker={setCenterMarker}
          setIsMapMoved={setIsMapMoved}
          onSearch={fn()}
          userMarkerRef={userMarkerRef}
        />
      </div>
    );
  },
};

export const WithoutMap: Story = {
  render: () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [centerMarker, setCenterMarker] = useState<naver.maps.Marker | null>(
      null
    );

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [, setIsMapMoved] = useState(true);

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const userMarkerRef = useRef<naver.maps.Marker | null>(null);

    return (
      <div className="relative w-96 h-80 bg-gray-200 rounded-lg overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-100 to-orange-100 flex items-center justify-center">
          <p className="text-gray-600 text-sm">지도 없음 (null)</p>
        </div>
        <SearchHereButton
          map={null}
          centerMarker={centerMarker}
          setCenterMarker={setCenterMarker}
          setIsMapMoved={setIsMapMoved}
          onSearch={fn()}
          userMarkerRef={userMarkerRef}
        />
      </div>
    );
  },
};

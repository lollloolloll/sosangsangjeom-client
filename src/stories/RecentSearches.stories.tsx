import type { Meta, StoryObj } from "@storybook/nextjs";
import { fn } from "storybook/test";
import RecentSearches from "@/entities/search/ui/RecentSearches";

const meta: Meta<typeof RecentSearches> = {
  title: "Search/RecentSearches",
  component: RecentSearches,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
최근 검색어 목록을 보여주는 컴포넌트입니다.

- 검색어는 Chip 형태로 표시되며, 각 Chip의 닫기 버튼을 누르면 개별 삭제(\`onClose\`)가 가능합니다.
- '전체 삭제' 버튼으로 모든 검색어를 삭제(\`onClearAll\`)할 수 있습니다.

\`\`\`tsx
<RecentSearches
  keywords={["카페", "성수동", "팝업"]}
  onClose={handleClose}
  onClearAll={handleClearAll}
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    keywords: {
      control: "object",
      description: "최근 검색어 문자열 배열",
    },
    onClose: {
      action: "closed",
      description: "개별 검색어 닫기 버튼 클릭 핸들러",
    },
    onClearAll: {
      action: "cleared",
      description: "전체 삭제 버튼 클릭 핸들러",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    keywords: ["카페", "성수동 맛집", "팝업스토어", "원데이클래스"],
    onClose: fn(),
    onClearAll: fn(),
  },
};

export const Empty: Story = {
  args: {
    keywords: [],
    onClose: fn(),
    onClearAll: fn(),
  },
};

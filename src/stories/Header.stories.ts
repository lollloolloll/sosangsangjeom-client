import type { Meta, StoryObj } from "@storybook/react";
import Header from "@/widgets/header/ui/Header";
import { fn } from "@storybook/test";

const meta = {
  title: "Widgets/Header",
  component: Header,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Header는 페이지 상단에서 다양한 역할을 수행하는 복합 헤더 컴포넌트입니다.  
\`variant\` prop에 따라 4가지 타입으로 동작합니다:

1. \`default\`: 기본 헤더. 왼쪽 타이틀 + 오른쪽 아이콘 3개(검색, 채팅, 메뉴)
2. \`floating\`: 플로팅 시트용 헤더. 왼쪽 위치 정보 + 오른쪽 정렬 Chip
3. \`back\`: 뒤로가기 버튼만 있는 간단한 헤더
4. \`search\`: 검색창과 닫기 버튼이 포함된 검색용 헤더

---

### 기본 사용 예시:

\`\`\`tsx
<Header variant="default" title="소상상점" />
<Header variant="floating" location="도봉구 방학동 13주변" onSortClick={...} />
<Header variant="back" onBackClick={...} />
<Header variant="search" searchValue="커피" onChangeSearch={...} onCloseClick={...} />
<Header variant="chatting" onBackClick={...} onSearchClick={...} />
\`\`\`
        `.trim(),
      },
    },
  },
  argTypes: {
    variant: {
      control: "radio",
      options: ["default", "floating", "back", "search", "chatting"],
      description: "헤더 타입 선택",
    },
    title: {
      control: "text",
      description: "[default] 헤더 좌측 타이틀 텍스트",
    },
    location: {
      control: "text",
      description: "[floating] 현재 위치 텍스트",
    },
    searchValue: {
      control: "text",
      description: "[search] 검색창에 표시될 값",
    },
    onSearchClick: {
      action: "clicked",
      description: "[default] 검색 아이콘 클릭 이벤트",
    },
    onChatClick: {
      action: "clicked",
      description: "[default] 채팅 아이콘 클릭 이벤트",
    },
    onSortClick: {
      action: "clicked",
      description: "[floating] 정렬 Chip 클릭 이벤트",
    },
    onBackClick: {
      action: "clicked",
      description: "[back] 뒤로가기 버튼 클릭 이벤트",
    },
    onChangeSearch: {
      action: "changed",
      description: "[search] 검색어 입력 변경 이벤트",
    },
    onCloseClick: {
      action: "clicked",
      description: "[search] 닫기 버튼 클릭 이벤트",
    },
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof Header>;

export const Default: Story = {
  args: {
    variant: "default",
    title: "소상상점",
    onSearchClick: fn(),
    onChatClick: fn(),
  },
};

export const Floating: Story = {
  args: {
    variant: "floating",
    location: "도봉구 방학동 13주변",
    onSortClick: fn(),
  },
};

export const Back: Story = {
  args: {
    variant: "back",
    onBackClick: fn(),
  },
};

export const Search: Story = {
  args: {
    variant: "search",
    searchValue: "검색어",
    onChangeSearch: fn(),
    onCloseClick: fn(),
  },
};

export const Chatting: Story = {
  args: {
    variant: "chatting",
    onBackClick: fn(),
    onSearchClick: fn(),
  },
};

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
\`variant\` prop에 따라 7가지 타입으로 동작합니다:

1. \`default\`: 기본 헤더. 왼쪽 타이틀 + 오른쪽 아이콘 3개(검색, 채팅, 메뉴)
2. \`floating\`: 플로팅 시트용 헤더. 왼쪽 위치 정보 + 오른쪽 정렬 Chip
3. \`back\`: 뒤로가기 버튼만 있는 간단한 헤더
4. \`search\`: 검색창과 닫기 버튼이 포함된 검색용 헤더
5. \`storeDetail\`: 상점 상세 페이지용 헤더. 뒤로가기, 하트, 공유 아이콘 포함
6. \`chat\`: 채팅 페이지용 헤더. 뒤로가기, 검색 아이콘 포함
7. \`my\`: 마이페이지용 헤더. 로고 및 마이페이지 타이틀 + 작성, 설정 아이콘 포함
8. \`chatDetail\`: 채팅 페이지 상세용 헤더. 뒤로가기, 햄버거 아이콘 포함


---

### 기본 사용 예시:

\`\`\`tsx
<Header variant="default" title="소상상점" />
<Header variant="floating" location="도봉구 방학동 13주변" onSortClick={...} />
<Header variant="back" onBackClick={...} />
<Header variant="search" searchValue="커피" onChangeSearch={...} onCloseClick={...} />
<Header variant="storeDetail" onBackClick={...} onHeartClick={...} onShareClick={...} />
<Header variant="chat" onBackClick={...} onSearchClick={...} />
<Header variant="my" onWriteClick={...} onSettingClick={...} />
<Header variant="chatDetail" onBackClick={...} onHamburgerClick={...} />
\`\`\`
        `.trim(),
      },
    },
  },
  argTypes: {
    variant: {
      control: "radio",
      options: [
        "default",
        "floating",
        "back",
        "search",
        "chat",
        "storeDetail",
        "my",
        "chatDetail",
<<<<<<< HEAD
        "alert",
=======
>>>>>>> develop
      ],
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
    onHeartClick: {
      action: "clicked",
      description: "[storeDetail] 하트 아이콘 클릭 이벤트",
    },
    onShareClick: {
      action: "clicked",
      description: "[storeDetail] 공유 아이콘 클릭 이벤트",
    },
    onWriteClick: {
      action: "clicked",
      description: "[my] 글쓰기 아이콘 클릭 이벤트",
    },
    onSettingClick: {
      action: "clicked",
      description: "[my] 설정 아이콘 클릭 이벤트",
    },
    onHamburgerClick: {
      action: "clicked",
      description: "[chatDetail] 햄버거 클릭 이벤트",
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

export const Chat: Story = {
  args: {
    variant: "chat",
    onBackClick: fn(),
    onSearchClick: fn(),
  },
};

export const StoreDetail: Story = {
  args: {
    variant: "storeDetail",
    storeName: "소상상점",
    onBackClick: fn(),
    onHeartClick: fn(),
    onShareClick: fn(),
  },
};

export const My: Story = {
  args: {
    variant: "my",
    onWriteClick: fn(),
    onSettingClick: fn(),
  },
};
export const ChatDetail: Story = {
  args: {
    variant: "chatDetail",
    onBackClick: fn(),
    onHamburgerClick: fn(),
  },
};
<<<<<<< HEAD

export const Alert: Story = {
  args: {
    variant: "alert",
  },
};
=======
>>>>>>> develop

import type { Meta, StoryObj } from "@storybook/nextjs";
import PopularSearches from "@/entities/search/ui/PopularSearches";

const meta: Meta<typeof PopularSearches> = {
  title: "Search/PopularSearches",
  component: PopularSearches,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
'username'님 이런 콜라보 어때요? 라는 문구와 함께 인기 검색어 목록을 보여주는 컴포넌트입니다.

- 컴포넌트가 마운트될 때 인기 검색어 API를 호출하여 목록을 가져옵니다.
- 각 검색어는 PopularSearchItem으로 렌더링됩니다.

\`\`\`tsx
<PopularSearches username="소상" />
\`\`\`

**참고:** 실제 API 호출이 있는 컴포넌트이므로, 스토리북에서는 실제 데이터가 표시되거나 로딩/에러 상태가 표시될 수 있습니다.
        `,
      },
    },
  },
  argTypes: {
    username: {
      control: "text",
      description: "사용자 이름",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    username: "소상",
  },
};

export const LongUsername: Story = {
  args: {
    username: "소상상점사장님",
  },
};

export const ShortUsername: Story = {
  args: {
    username: "김",
  },
};

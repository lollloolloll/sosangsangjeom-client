import type { Meta, StoryObj } from "@storybook/nextjs";
import { fn } from "storybook/test";
import HomeCategoryMenu from "@/entities/home/ui/HomeCategoryMenu";
import TestIcon from "@/assets/icons/24/userThumb.svg";

const meta: Meta<typeof HomeCategoryMenu> = {
  title: "Home/HomeCategoryMenu",
  component: HomeCategoryMenu,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
홈 화면에서 카테고리별 바로가기 메뉴를 구성하는 아이템 컴포넌트입니다.

- 아이콘과 라벨로 구성됩니다.
- 아이콘은 SVG 컴포넌트(\`icon\`) 또는 이미지 URL(\`iconUrl\`)로 전달할 수 있습니다.

\`\`\`tsx
<HomeCategoryMenu icon={MyIcon} label=\"마이페이지\" onClick={...} />
<HomeCategoryMenu iconUrl=\"/icons/map.svg\" label=\"지도\" onClick={...} />
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    label: {
      control: "text",
      description: "메뉴 라벨",
    },
    icon: {
      control: false,
      description: "아이콘으로 사용할 SVG 컴포넌트",
    },
    iconUrl: {
      control: "text",
      description: "아이콘으로 사용할 이미지 URL",
    },
    onClick: {
      action: "clicked",
      description: "메뉴 클릭 이벤트 핸들러",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const WithComponentIcon: Story = {
  args: {
    label: "컴포넌트 아이콘",
    icon: TestIcon,
    onClick: fn(),
  },
};

export const WithUrlIcon: Story = {
  args: {
    label: "URL 아이콘",
    iconUrl: "https://placehold.co/64x64/png",
    onClick: fn(),
  },
};


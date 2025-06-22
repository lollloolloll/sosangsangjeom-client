import type { Meta, StoryObj } from "@storybook/react";
import UserProfile from "../entities/user/ui/UserProfile";

const meta: Meta<typeof UserProfile> = {
  title: "Entities/UserProfile",
  component: UserProfile,
  parameters: {
    // CollaborationCard 예시처럼 layout을 'centered'로 설정합니다.
    // 컴포넌트가 캔버스 중앙에 표시됩니다.
    layout: "centered",
    docs: {
      description: {
        component: `
**UserProfile 컴포넌트**는 사용자의 이름과 프로필 이미지를 표시하는 컴포넌트입니다.

- \`image\` prop 유무에 따라 프로필 이미지 또는 기본 Avatar를 렌더링합니다.
- \`name\` prop으로 사용자 이름을 표시합니다.
- \`size\`에 따라 \`sm\`, \`md\`, \`lg\`, \`chatSide\` 네 가지 크기를 지원합니다.

\`\`\`tsx
<UserProfile name="홍길동" size="md" image="https://via.placeholder.com/150" />
\`\`\`
        `.trim(),
      },
    },
  },
  tags: ["autodocs"],
  // argTypes는 상세하게 유지하여 Controls 탭의 가독성을 높입니다.
  argTypes: {
    image: {
      control: "text",
      description: "사용자 프로필 이미지 URL (선택 사항)",
    },
    name: {
      control: "text",
      description: "사용자 이름",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg", "chatSide"],
      description: "프로필 표시 크기",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// 가장 기본적인 상태 (이미지 있음)
export const DefaultWithImage: Story = {
  name: "기본 (이미지 O)",
  args: {
    image: "https://via.placeholder.com/150/92c952",
    name: "소상공인 A",
    size: "md",
  },
};

// 이미지가 없는 상태
export const DefaultWithoutImage: Story = {
  name: "기본 (이미지 X)",
  args: {
    name: "소상공인 B",
    size: "md",
  },
};

// 큰 크기
export const Large: Story = {
  name: "큰 크기",
  args: {
    image: "https://via.placeholder.com/150/FF0000/FFFFFF?text=LG",
    name: "큰 사용자",
    size: "lg",
  },
};

// 작은 크기
export const Small: Story = {
  name: "작은 크기",
  args: {
    image: "https://via.placeholder.com/150/0000FF/FFFFFF?text=SM",
    name: "작은 사용자",
    size: "sm",
  },
};

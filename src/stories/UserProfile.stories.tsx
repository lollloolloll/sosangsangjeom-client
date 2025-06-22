import type { Meta, StoryObj } from "@storybook/react";
import UserProfile from "../entities/user/ui/UserProfile";

const meta: Meta<typeof UserProfile> = {
  title: "User/UserProfile",
  component: UserProfile,
  parameters: {
    layout: "centered",
    // Avatar 스토리의 상세 설명 포맷을 적용
    docs: {
      description: {
        component: `
**UserProfile 컴포넌트**는 사용자의 이름과 프로필 이미지를 표시하는 컴포넌트입니다.

- \`image\` prop으로 사용자 프로필 이미지 URL을 전달할 수 있습니다. 이미지가 없으면 이름의 첫 글자를 보여줍니다.
- \`name\` prop으로 사용자 이름을 표시합니다.
- \`size\`에 따라 sm, md, lg, chatSide 네 가지 크기를 설정할 수 있습니다.

\`\`\`tsx
// 이미지가 있는 경우
<UserProfile name="홍길동" size="md" image="https://via.placeholder.com/150" />

// 이미지가 없는 경우
<UserProfile name="심청" size="lg" />
\`\`\`
        `.trim(),
      },
    },
  },
  tags: ["autodocs"],
  // Avatar 스토리의 argTypes 포맷(한글 설명)을 적용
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

// Avatar 스토리의 네이밍 컨벤션([상태][크기])을 적용
export const Medium: Story = {
  args: {
    name: "소상공인 1",
    size: "md",
  },
};

export const MediumWithImage: Story = {
  args: {
    image: "https://via.placeholder.com/150",
    name: "소상공인 2",
    size: "md",
  },
};

export const Small: Story = {
  args: {
    name: "소상공인 3",
    size: "sm",
  },
};

export const SmallWithImage: Story = {
  args: {
    image: "https://via.placeholder.com/150/0000FF/FFFFFF?text=SM",
    name: "Small Image User",
    size: "sm",
  },
};

export const Large: Story = {
  args: {
    name: "Large User",
    size: "lg",
  },
};

export const LargeWithImage: Story = {
  args: {
    image: "https://via.placeholder.com/150/FF0000/FFFFFF?text=LG",
    name: "Large Image User",
    size: "lg",
  },
};

export const ChatSide: Story = {
  args: {
    name: "Chat User",
    size: "chatSide",
  },
};

export const ChatSideWithImage: Story = {
  args: {
    image: "https://via.placeholder.com/150/00FF00/FFFFFF?text=Chat",
    name: "Chat Image User",
    size: "chatSide",
  },
};

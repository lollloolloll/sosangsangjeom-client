import type { Meta, StoryObj } from "@storybook/nextjs";
import { GroupStoreImageOverlay } from "../entities/group-stores/";

const meta: Meta<typeof GroupStoreImageOverlay> = {
  title: "group-stores/GroupStoreImageOverlay",
  component: GroupStoreImageOverlay,
  tags: ["autodocs"],
  argTypes: {
    images: {
      control: "object",
      description: "배경 이미지 URL 배열",
    },
    name: {
      control: "text",
      description: "상점가 이름",
    },
    description: {
      control: "text",
      description: "상점가 설명",
    },
    memberCount: {
      control: "number",
      description: "멤버 수",
    },
  },
};

export default meta;
type Story = StoryObj<typeof GroupStoreImageOverlay>;

export const Default: Story = {
  args: {
    images: ["https://placehold.co/600x400/png"],
    name: "도봉구 골목형상점가",
    description:
      "안녕하세요, 많은 상인분들과 함께하고 있는 도봉산옛길골목형성가입니다. 다양한 협업 소식을 전해드릴게요!",
    memberCount: 12,
  },
};

export const NoImage: Story = {
  args: {
    images: [],
    name: "이미지 없는 상점가",
    description: "이 상점가는 이미지가 없습니다.",
    memberCount: 5,
  },
};

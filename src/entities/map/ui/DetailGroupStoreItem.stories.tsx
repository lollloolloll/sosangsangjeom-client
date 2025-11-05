import type { Meta, StoryObj } from "@storybook/nextjs";
import DetailGroupStoreItem from "./DetailGroupStoreItem";

const meta: Meta<typeof DetailGroupStoreItem> = {
  title: "map/DetailGroupStoreItem",
  component: DetailGroupStoreItem,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    thumbnailUrl: { control: "text" },
    title: { control: "text" },
    region: { control: "text" },
    storeGroupCount: { control: "number" },
    collaboCount: { control: "number" },
    onStoreGroupClick: { action: "onStoreGroupClick" },
    onCollaboClick: { action: "onCollaboClick" },
    onClick: { action: "onClick" },
  },
};

export default meta;
type Story = StoryObj<typeof DetailGroupStoreItem>;

export const Default: Story = {
  args: {
    thumbnailUrl: "https://placehold.co/72x72/png",
    title: "상점 이름",
    region: "서울시 강남구",
    storeGroupCount: 12,
    collaboCount: 5,
    onStoreGroupClick: () => alert("스토어 그룹 클릭!"),
    onCollaboClick: () => alert("콜라보 클릭!"),
    onClick: () => alert("아이템 클릭!"),
  },
};

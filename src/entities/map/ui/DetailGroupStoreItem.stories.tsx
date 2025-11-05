import type { Meta, StoryObj } from "@storybook/nextjs";
import DetailGroupStoreItem from "./DetailGroupStoreItem";

const meta: Meta<typeof DetailGroupStoreItem> = {
  title: "map/DetailGroupStoreItem",
  component: DetailGroupStoreItem,
  parameters: {
    layout: "centered",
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
  },
};

export const NoRegion: Story = {
  args: {
    ...Default.args,
    region: null,
  },
};

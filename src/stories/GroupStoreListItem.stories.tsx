import type { Meta, StoryObj } from "@storybook/nextjs";
import GroupStoreListItem from "../entities/group-stores/ui/GroupStoreListItem";
import { Store } from "../entities/store/types";

const meta: Meta<typeof GroupStoreListItem> = {
  title: "group-stores/GroupStoreListItem",
  component: GroupStoreListItem,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {},
};

export default meta;
type Story = StoryObj<typeof GroupStoreListItem>;

const mockStore: Pick<
  Store,
  "id" | "thumbnail" | "name" | "infoStoreCategory" | "address" | "isBaged"
> = {
  id: 1,
  thumbnail: "https://placehold.co/80x80/png",
  name: "상점 이름",
  infoStoreCategory: [
    {
      id: 1,
      value: "음식점",
      storeTypeId: 1,
      createdAt: new Date().toISOString(),
      storeType: {
        id: 1,
        value: "한식",
        createdAt: new Date().toISOString(),
        categories: [],
      },
    },
  ],
  address: "서울시 강남구 테헤란로 123",
  isBaged: true,
};

export const Default: Story = {
  args: {
    store: mockStore,
  },
};

export const NoBadge: Story = {
  args: {
    store: {
      ...mockStore,
      isBaged: false,
    },
  },
};

export const NoCategory: Story = {
  args: {
    store: {
      ...mockStore,
      infoStoreCategory: [],
    },
  },
};

export const LongText: Story = {
  args: {
    store: {
      ...mockStore,
      name: "아주 아주 아주 아주 아주 아주 아주 아주 긴 가게 이름",
      address: "서울특별시 강남구 테헤란로 123번길 456 789타워 101112호",
    },
  },
};

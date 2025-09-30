import type { Meta, StoryObj } from "@storybook/nextjs";
import { fn } from "storybook/test";
import CollaborationListItem from "@/entities/collaboration/ui/CollaborationListItem";
import { AGREEMENTS_PROGRESS_STATE } from "@/entities/collaboration";

const meta: Meta<typeof CollaborationListItem> = {
  title: "Collaboration/CollaborationListItem",
  component: CollaborationListItem,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
협업 정보를 리스트 형태로 보여주는 아이템 컴포넌트입니다.

- 썸네일, 진행 상태, 카테고리, 제목, 참여자 아바타를 표시합니다.
- 협업 목록 페이지 등에서 사용됩니다.

\ PSEUDO_CODE
<CollaborationListItem
  thumbnailUrl="/images/item.jpg"
  title="새로운 협업 아이템"
  category="팝업"
  progressState={AGREEMENTS_PROGRESS_STATE.RECRUITING}
  participantThumbnailUrls={["/path/to/avatar1.jpg"]}
  participantCount={5}
  onClick={handleClick}
/>
 PSEUDO_CODE
        `,
      },
    },
  },
  argTypes: {
    thumbnailUrl: {
      control: "text",
      description: "썸네일 이미지 URL",
    },
    title: {
      control: "text",
      description: "협업 제목",
    },
    category: {
      control: "text",
      description: "협업 카테고리",
    },
    progressState: {
      control: "select",
      options: Object.values(AGREEMENTS_PROGRESS_STATE),
      description: "협업 진행 상태",
    },
    participantThumbnailUrls: {
      control: "object",
      description: "참여자 썸네일 URL 배열",
    },
    participantCount: {
      control: "number",
      description: "총 참여자 수",
    },
    onClick: {
      action: "clicked",
      description: "아이템 클릭 이벤트 핸들러",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleUrls = [
  "https://placehold.co/24x24/E98478/FFFFFF/png",
  "https://placehold.co/24x24/78E98A/FFFFFF/png",
  "https://placehold.co/24x24/788AE9/FFFFFF/png",
];

export const Recruiting: Story = {
  args: {
    thumbnailUrl: "https://placehold.co/72x72/png",
    title: "새로운 협업 아이템 모집중",
    category: "팝업",
    progressState: AGREEMENTS_PROGRESS_STATE.RECRUITING,
    participantThumbnailUrls: sampleUrls,
    participantCount: 10,
    onClick: fn(),
  },
};

export const InProgress: Story = {
  args: {
    thumbnailUrl: "https://placehold.co/72x72/png",
    title: "협업 진행중",
    category: "이벤트",
    progressState: AGREEMENTS_PROGRESS_STATE.STARTING,
    participantThumbnailUrls: sampleUrls,
    participantCount: 5,
    onClick: fn(),
  },
};

export const Completed: Story = {
  args: {
    thumbnailUrl: "https://placehold.co/72x72/png",
    title: "완료된 협업",
    category: "제품개발",
    progressState: AGREEMENTS_PROGRESS_STATE.COMPLETED,
    participantThumbnailUrls: sampleUrls,
    participantCount: 8,
    onClick: fn(),
  },
};

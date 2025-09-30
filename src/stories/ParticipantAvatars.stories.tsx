import type { Meta, StoryObj } from "@storybook/nextjs";
import ParticipantAvatars from "@/shared/ui/ParticipantAvatars";

const meta: Meta<typeof ParticipantAvatars> = {
  title: "Shared/ParticipantAvatars",
  component: ParticipantAvatars,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
여러 참여자의 프로필 썸네일을 겹쳐서 보여주는 컴포넌트입니다.

- 
maxVisible
을 초과하는 참여자는 
+N명
 형태로 표시됩니다.
- 썸네일이 없는 참여자는 기본 아이콘으로 표시됩니다.

\`\`\`tsx
<ParticipantAvatars
  thumbnailUrls={["/path/to/img1.jpg", null, "/path/to/img3.jpg"]}
  totalCount={5}
  maxVisible={3}
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    thumbnailUrls: {
      control: "object",
      description: "표시할 참여자 썸네일 URL 배열",
    },
    totalCount: {
      control: "number",
      description: "전체 참여자 수",
    },
    maxVisible: {
      control: "number",
      description: "화면에 표시할 최대 아바타 수",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleUrls = [
  "https://placehold.co/24x24/E98478/FFFFFF/png",
  "https://placehold.co/24x24/78E98A/FFFFFF/png",
  "https://placehold.co/24x24/788AE9/FFFFFF/png",
  "https://placehold.co/24x24/E9E278/FFFFFF/png",
];

export const Default: Story = {
  args: {
    thumbnailUrls: sampleUrls.slice(0, 3),
    totalCount: 3,
    maxVisible: 3,
  },
};

export const WithHiddenCount: Story = {
  args: {
    thumbnailUrls: sampleUrls.slice(0, 3),
    totalCount: 10,
    maxVisible: 3,
  },
};

export const WithNulls: Story = {
  args: {
    thumbnailUrls: [sampleUrls[0], null, sampleUrls[2]],
    totalCount: 5,
    maxVisible: 3,
  },
};

export const LessThanMax: Story = {
  args: {
    thumbnailUrls: sampleUrls.slice(0, 2),
    totalCount: 2,
    maxVisible: 5,
  },
};

export const NoParticipants: Story = {
  args: {
    thumbnailUrls: [],
    totalCount: 0,
  },
};

import type { Meta, StoryObj } from "@storybook/nextjs";
import { fn } from "storybook/test";
import CollaborationGalleryItem from "@/entities/collaboration/ui/CollaborationGalleryItem";

const meta: Meta<typeof CollaborationGalleryItem> = {
  title: "Collaboration/CollaborationGalleryItem",
  component: CollaborationGalleryItem,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
갤러리 형태로 협업 정보를 보여주는 아이템 컴포넌트입니다.

- 썸네일, 카테고리 태그, 제목, 지역, 상점명을 표시합니다.
- 가로 스크롤 리스트 등에 사용하기 적합합니다.

\includegraphics[width=0.8\textwidth]{example-image}

\begin{lstlisting}[language=tsx]
<CollaborationGalleryItem
  thumbnailUrl="/images/thumb.jpg"
  title="겨울 시즌 디저트 콜라보"
  category="디저트"
  region="서울 성동구"
  storename="성수과자점"
  onClick={handleClick}
/>
\end{lstlisting}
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
    region: {
      control: "text",
      description: "지역 정보",
    },
    storename: {
      control: "text",
      description: "상점 이름",
    },
    onClick: {
      action: "clicked",
      description: "아이템 클릭 이벤트 핸들러",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    thumbnailUrl: "https://placehold.co/160x160/png",
    title: "겨울 시즌 디저트 콜라보",
    category: "디저트",
    region: "서울 성동구",
    storename: "성수과자점",
    onClick: fn(),
  },
};

export const NoImage: Story = {
  args: {
    title: "이미지 없는 콜라보",
    category: "팝업",
    region: "서울 마포구",
    storename: "연남상회",
    onClick: fn(),
  },
};

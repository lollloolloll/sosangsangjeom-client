import type { Meta, StoryObj } from "@storybook/nextjs";
import { fn } from "storybook/test";
import HomeNavLink from "@/entities/home/ui/HomeNavLink";

const meta: Meta<typeof HomeNavLink> = {
  title: "Home/HomeNavLink",
  component: HomeNavLink,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
홈 화면에서 다른 페이지로의 이동을 유도하는 링크 컴포넌트입니다.

- 텍스트와 강조 텍스트, 오른쪽 화살표 아이콘으로 구성됩니다.
- 섹션 제목 등으로 사용됩니다.

\includegraphics[width=0.5\textwidth]{example-image-a}
\includegraphics[width=0.5\textwidth]{example-image-b}

\begin{lstlisting}[language=tsx]
<HomeNavLink
  leftText="요즘 뜨는"
  highlightText="소상상점"
  rightText="바로가기"
  onClick={handleClick}
/>
\end{lstlisting}
        `,
      },
    },
  },
  argTypes: {
    leftText: {
      control: "text",
      description: "왼쪽 텍스트",
    },
    highlightText: {
      control: "text",
      description: "가운데 강조 텍스트",
    },
    rightText: {
      control: "text",
      description: "오른쪽 텍스트",
    },
    onClick: {
      action: "clicked",
      description: "클릭 이벤트 핸들러",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    leftText: "요즘 뜨는",
    highlightText: "소상상점",
    rightText: "바로가기",
    onClick: fn(),
  },
};

export const HighlightOnly: Story = {
  args: {
    highlightText: "추천 소상상점",
    onClick: fn(),
  },
};

export const NoHighlight: Story = {
  args: {
    leftText: "전체 목록 보기",
    onClick: fn(),
  },
};

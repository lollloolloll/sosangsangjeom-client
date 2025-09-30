import type { Meta, StoryObj } from "@storybook/nextjs";
import DraggableContainer from "@/shared/ui/DraggableContainer";

const meta: Meta<typeof DraggableContainer> = {
  title: "Shared/DraggableContainer",
  component: DraggableContainer,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
마우스나 터치로 드래그하여 가로 스크롤을 할 수 있는 컨테이너입니다.

- 관성 스크롤 효과가 적용되어 부드러운 스크롤 경험을 제공합니다.
- 내부에 있는 아이템들의 클릭 이벤트와 드래그를 구분하여, 드래그 시에는 클릭이 방지됩니다.

\{\`\`tsx\n<DraggableContainer className=\"gap-4\">
  {items.map(item => <MyItem key={item.id} onClick={...} />)}
</DraggableContainer>
\{\`\`
        `,
      },
    },
  },
  argTypes: {
    children: {
      control: false,
      description: "스크롤될 자식 요소들",
    },
    className: {
      control: "text",
      description: "컨테이너에 적용할 추가 Tailwind CSS 클래스",
    },
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-md p-4 bg-gray-100">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

const SampleItem = ({
  text,
  onClick,
}: { text: string; onClick: () => void }) => (
  <div
    onClick={onClick}
    className="flex-shrink-0 w-32 h-32 bg-Chateau-Green-400 text-white rounded-lg flex items-center justify-center cursor-pointer"
  >
    {text}
  </div>
);

export const Default: Story = {
  render: (args) => (
    <DraggableContainer {...args}>
      {Array.from({ length: 10 }).map((_, i) => (
        <SampleItem
          key={i}
          text={`Item ${i + 1}`}
          onClick={() => alert(`Clicked Item ${i + 1}`)}
        />
      ))}
    </DraggableContainer>
  ),
  args: {
    className: "gap-4",
  },
};

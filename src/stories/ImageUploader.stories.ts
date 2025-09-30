import { Meta, StoryObj } from "@storybook/nextjs";
import ImageUploader from "@/widgets/ImageUploader/ui/ImageUploader";

const meta: Meta<typeof ImageUploader> = {
  title: "Widgets/ImageUploader",
  component: ImageUploader,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
ImageUploader 컴포넌트는 이미지 파일을 업로드하고 미리보기를 제공하는 UI 컴포넌트입니다.

- 클릭하여 갤러리에서 파일을 선택할 수 있습니다.
- 파일 선택 시 서버(mock 또는 실제)로 업로드됩니다.
- 첫 번째 업로드한 이미지는 자동으로 '대표 사진'으로 표시됩니다.
- 이미지마다 삭제(X) 버튼이 나타나며, 클릭 시 제거할 수 있습니다.

\`\`\`tsx
<ImageUploader />
\`\`\`
        `.trim(),
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof ImageUploader>;

export const Default: Story = {
  args: {},
};

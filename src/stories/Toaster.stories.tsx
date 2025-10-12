import type { Meta, StoryObj } from "@storybook/nextjs";
import AppToaster from "@/shared/ui/Toaster";
import toast from "react-hot-toast";
import Button from "@/shared/ui/button/Button";

const meta: Meta<typeof AppToaster> = {
  title: "Shared/Toaster",
  component: AppToaster,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
앱 전체에서 사용될 토스트 메시지의 스타일과 위치를 설정하는 컴포넌트입니다.

- \`react-hot-toast\`를 래핑하여 사용합니다.
- 위치는 'top-center'로 고정되어 있습니다.
- 이 컴포넌트는 앱의 최상위 레이아웃에 한 번만 포함시키면 됩니다.
- 아래 버튼을 클릭하여 토스트 메시지 예시를 확인할 수 있습니다.

\`\`\`tsx
// _app.tsx or layout.tsx
import AppToaster from '@/shared/ui/Toaster';

function MyApp({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      <AppToaster />
    </>
  );
}
\`\`\`
        `,
      },
    },
  },
  decorators: [
    (Story) => (
      <div>
        <Story />
        <div className="mt-4 flex flex-col gap-2 w-64">
          <Button
            variant="primary"
            size="md"
            onClick={() => toast.success("성공적으로 저장되었습니다.")}
          >
            Show Success Toast
          </Button>
          <Button
            variant="default"
            size="md"
            onClick={() =>
              toast.error("오류가 발생했습니다. 다시 시도해주세요.")
            }
          >
            Show Error Toast
          </Button>
        </div>
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <AppToaster />,
};

import type { Meta, StoryObj } from "@storybook/nextjs";
import SplashScreen from "@/widgets/splashScreen/ui/SplashScreen";

const meta: Meta<typeof SplashScreen> = {
  title: "Widgets/SplashScreen",
  component: SplashScreen,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
앱 로딩 시 표시되는 스플래시 화면입니다.

- 로고와 서비스 이름이 중앙에 표시됩니다.
- 배경은 서비스의 메인 컬러로 채워집니다.

\ 
<SplashScreen />
\ 
`,
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};


import { TabList } from "@/shared";
import Header from "@/widgets/header/ui/Header";

export default function NotificationPage() {
  return (
    <div className="h-screen flex flex-col ">
      <div>
        <Header variant="alert" title="알림" onSettingClick={() => {}} />
        <TabList tabs={["전체", "공지", "꿀팁", "활동"]} onChange={() => {}} />
      </div>
      <div></div>
    </div>
  );
}

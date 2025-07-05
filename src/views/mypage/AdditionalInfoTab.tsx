import { Button } from "@/shared";

export default function AdditionalInfoTab() {
  return (
    <div className="flex flex-col px-4 py-5 gap-2">
      <label className="text-body text-gray-500">외부채널</label>
      <Button variant="secondary" size="lg" onClick={() => {}}>
        외부 채널 연결하기
      </Button>
    </div>
  );
}

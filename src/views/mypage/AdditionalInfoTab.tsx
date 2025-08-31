import { Button } from "@/shared";
import { useState } from "react";
import SearchInput from "@/shared/ui/input/SearchInput";

export default function AdditionalInfoTab() {
  const [showExternalLinkInput, setShowExternalLinkInput] = useState(false);
  const [linkValue, setLinkValue] = useState("");

  const handleAddExternalLinkClick = () => {
    setShowExternalLinkInput(true);
  };

  const handleLinkChange = (value: string) => {
    setLinkValue(value);
  };

  if (showExternalLinkInput) {
    return (
      <div className="flex flex-col px-4 py-5 gap-2">
        <label className="text-body text-gray-500">링크</label>
        <SearchInput
          value={linkValue}
          onChange={handleLinkChange}
          placeholder="링크를 입력하세요."
          isGray={true}
        />
        {/* Add a save button or other actions if needed based on Figma */}
      </div>
    );
  }

  return (
    <div className="flex flex-col px-4 py-5 gap-2">
      <label className="text-body text-gray-500">외부채널</label>
      <Button variant="secondary" size="lg" onClick={handleAddExternalLinkClick}>
        외부 채널 연결하기
      </Button>
    </div>
  );
}

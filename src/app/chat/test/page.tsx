"use client";

import Header from "@/widgets/header/ui/Header";
import { ChatType } from "@/entities/chat/types";
import { TabList, Button } from "@/shared/";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ChatTestPage() {
  const [selectedChatType, setSelectedChatType] = useState<ChatType>(
    ChatType.PERSONAL
  );
  const router = useRouter();

  // 이 테스트 페이지는 항상 채팅방이 없는 상태를 가정하므로,
  // 데이터 로딩 로직이나 실제 데이터 처리는 필요 없습니다.

  return (
    <div className="h-screen flex flex-col bg-gray-200">
      <div className="bg-white">
        <Header
          variant="chat"
          onBackClick={() => {}}
          onSearchClick={() => {}}
          className="px-2"
        />
        <TabList
          tabs={["개인", "협업"]}
          selected={selectedChatType === ChatType.PERSONAL ? 0 : 1}
          onChange={(index) => {
            setSelectedChatType(
              index === 0 ? ChatType.PERSONAL : ChatType.GROUP
            );
          }}
        />
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="h-full flex flex-col justify-center items-center bg-white">
          <div className="flex flex-col items-center gap-8 text-center">
            <div>
              <p className="text-body text-gray-700">생성된 채팅방이 없어요</p>
              <p className="text-subheadline text-gray-500 mt-1">
                {`관심있는 ${
                  selectedChatType === ChatType.PERSONAL ? "상점" : "협업"
                }에 연락해 보세요`}
              </p>
            </div>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => {
                const path =
                  selectedChatType === ChatType.PERSONAL
                    ? "/store"
                    : "/collaborations";
                router.push(path);
              }}
            >
              {`${
                selectedChatType === ChatType.PERSONAL ? "상점" : "협업"
              } 보러가기`}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

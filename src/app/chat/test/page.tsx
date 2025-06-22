"use client";

import Header from "@/widgets/header/ui/Header";
import { ChatType } from "@/entities/chat/types";
import { TabList } from "@/shared/";
import { useState } from "react";

export default function ChatTestPage() {
  const [selectedChatType, setSelectedChatType] = useState<ChatType>(
    ChatType.PERSONAL
  );

  // never[]는 "요소가 없는 배열"이라는 의미를 명확히 합니다.
  const filteredChatRooms: never[] = [];
  const isLoading = false;

  return (
    <div className="h-screen flex flex-col bg-gray-200">
      <div className="bg-white">
        <Header
          variant="chat"
          onBackClick={() => {}}
          onSearchClick={() => {}}
          className="py-2"
        />
        <TabList
          tabs={["개인", "협업"]}
          onChange={(index) => {
            setSelectedChatType(
              index === 0 ? ChatType.PERSONAL : ChatType.GROUP
            );
          }}
        />
      </div>
      <div className="flex-1 overflow-y-auto">
        {/* filteredChatRooms.length는 항상 0이므로, else 블록이 실행됩니다. */}
        {filteredChatRooms.length > 0 ? (
          <p>채팅방이 있습니다.</p>
        ) : (
          <div className="h-full flex flex-col justify-center items-center bg-white">
            {isLoading ? (
              <p>로딩 중...</p>
            ) : (
              <div className="flex flex-col items-center gap-8 text-center">
                <div>
                  <p className="text-callout text-gray-700">
                    생성된 채팅방이 없어요
                  </p>
                  <p className="text-subheadline text-gray-500 mt-1">
                    {`관심있는 ${
                      selectedChatType === ChatType.PERSONAL ? "상점" : "협업"
                    }에 연락해 보세요`}
                  </p>
                </div>

                <div className="border border-green-400 rounded-lg px-6 py-2 cursor-pointer">
                  <span className="text-green-400 font-semibold">
                    {`${
                      selectedChatType === ChatType.PERSONAL ? "개인" : "협업"
                    } 보러가기`}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}
        <div className="h-10" />
      </div>
    </div>
  );
}

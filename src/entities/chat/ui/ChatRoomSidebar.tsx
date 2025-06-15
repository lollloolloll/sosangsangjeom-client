// src/widgets/chat/ui/ChatRoomSidebar.tsx

"use client";

interface ChatRoomSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ChatRoomSidebar({
  isOpen,
  onClose,
}: ChatRoomSidebarProps) {
  return (
    <>
      {/* 1. 뒷 배경 (Overlay) */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity
          ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={onClose}
      />

      {/* 2. 사이드바 본체 */}
      <aside
        className={`fixed top-0 right-0 h-full w-4/5 max-w-sm bg-white shadow-xl z-50
                    transform transition-transform duration-300 ease-in-out
                    ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="p-4 border-b">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold">대화 정보</h2>
          </div>
        </div>

        {/* 메뉴 내용 (예시) */}
        <div className="p-4">
          <h3 className="font-semibold text-gray-800 mb-2">대화 상대</h3>
          <ul>
            <li className="p-2">사용자 1</li>
            <li className="p-2">사용자 2</li>
          </ul>
          <div className="border-t my-4" />
          <button className="w-full text-left p-2 text-red-500 hover:bg-red-50 rounded">
            채팅방 나가기
          </button>
        </div>
      </aside>
    </>
  );
}

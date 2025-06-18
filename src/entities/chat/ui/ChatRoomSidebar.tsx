"use client";

import ArrowIcon from "@icons/24/arrow.svg";
import LogoutIcon from "@icons/36/logout.svg";
import AlertIcon from "@icons/36/alert.svg";
import Image from "next/image";
import Avatar from "@/shared/ui/Avatar";

interface ChatRoomSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  chatRoomTitle: string;
  participantCount: number;
  participantProfileImages?: string[];
  participantNames?: string[];
}

export default function ChatRoomSidebar({
  isOpen,
  onClose,
  chatRoomTitle,
  participantCount,
  participantProfileImages = [],
  participantNames = [],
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
        {/* 헤더 */}
        <div className="flex justify-between items-center border-b p-4 pl-4 pr-2">
          <span className="text-headline font-bold text-gray-700">
            {chatRoomTitle}
          </span>
          <button
            onClick={onClose}
            className="flex-shrink-0 p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowIcon className="w-6 h-6" />
          </button>
        </div>

        {/* 메뉴 내용 */}
        <div className="p-4 flex-1 overflow-y-auto">
          <p className="font-bold text-headline text-gray-700 mb-3">
            참여 인원 ({participantCount}명)
          </p>
          <div className="flex flex-col gap-3">
            {participantProfileImages?.map((image, index) => (
              <div key={index} className="flex items-center gap-3">
                {image ? (
                  <Image
                    src={image}
                    alt={`${
                      participantNames[index] || `Participant ${index + 1}`
                    } 썸네일`}
                    width={36}
                    height={36}
                    className="w-9 h-9 rounded-full object-cover"
                  />
                ) : (
                  <Avatar type="user" size="xs" />
                )}
                <span className="text-gray-700">
                  {participantNames[index] || `참가자 ${index + 1}`}
                </span>
              </div>
            ))}
          </div>
          <div className="border-t my-4" />
        </div>

        {/* 하단 고정 버튼들 */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t">
          <div className="flex justify-between items-center px-4">
            <button className="flex flex-col items-center gap-2 p-4 hover:bg-gray-100 rounded-lg transition-colors min-w-0">
              <LogoutIcon className="w-6 h-6 flex-shrink-0" />
              <span className="text-xs text-gray-400 whitespace-nowrap">
                나가기
              </span>
            </button>
            <button className="flex flex-col items-center gap-2 p-4 hover:bg-gray-100 rounded-lg transition-colors min-w-0">
              <AlertIcon className="w-6 h-6 flex-shrink-0" />
              <span className="text-xs text-gray-400 whitespace-nowrap">
                알림
              </span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { MypageCollaborationTab, MypageOverviewTab } from "@/views/mypage";
import Header from "@/widgets/header/ui/Header";
import { GetUserData, getUsersOwn } from "@/entities/user";
import { Avatar, ProfileAvatar, TabList, Tag } from "@/shared";

export default function MyPage() {
  const router = useRouter();

  const [user, setUser] = useState<GetUserData>(); // 내 정보
  const [selectedTab, setSelectedTab] = useState(0); // 탭 인덱스

  useEffect(() => {
    const fetch = async () => {
      const res = await getUsersOwn();
      console.log("마이페이지 res===", res.data);

      setUser(res.data);
    };
    fetch();
  }, []);

  if (!user) return <p className="p-4">불러오는 중...</p>;

  return (
    <div className="h-screen overflow-auto w-full bg-gray-100 pb-24">
      {/* 헤더 */}
      <div className="pl-4 pr-2">
        <Header
          variant="my"
          onWriteClick={() => {
            router.push("/mypage/edit");
          }}
          onSettingClick={() => {
            router.push("/mypage/settings");
          }}
        />
      </div>

      {/* 대표 정보 */}
      <div className="flex flex-col py-5 px-4 gap-3 border-b border-gray-300">
        {/* 상점 카드 */}
        <div className="min-w-[12.5rem] flex items-center gap-3">
          {user.store?.thumbnail ? (
            <ProfileAvatar url={user.profileImageUrl} size="m" />
          ) : (
            <div>
              <Avatar type="user" size="md" />
            </div>
          )}
          <div className="flex flex-col gap-[0.125rem]">
            <p className="text-body font-bold text-gray-700">
              {user.store?.name}
            </p>
            <p className="text-callout text-gray-600">
              {[user.store?.address]}
            </p>
          </div>
        </div>

        <div className="flex gap-1">
          {user.store?.infoStoreCategory?.map((category) => (
            <Tag key={category.id} variant="default" color="green">
              {"#" + category.value}
            </Tag>
          ))}
          {user.store?.infoStoreType?.map((type) => (
            <Tag key={type.id} variant="default" color="green">
              {"#" + type.value}
            </Tag>
          ))}
        </div>

        <p className="text-body text-gray-700 break-keep whitespace-pre-line">
          {user.store?.content}
        </p>
      </div>

      {/* 탭 */}
      <TabList
        tabs={["홈", "협업"]}
        selected={selectedTab}
        onChange={(index) => setSelectedTab(index)}
      />

      {/* 탭 - 홈 */}
  {selectedTab === 0 && <MypageOverviewTab store={user.store} />}

      {/* 탭 - 협업 */}
  {selectedTab === 1 && (
        <MypageCollaborationTab storeId={user.storeId} />
      )}
    </div>
  );
}

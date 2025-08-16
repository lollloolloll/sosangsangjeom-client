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
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const res = await getUsersOwn();
        setUser(res.data);
      } catch (err) {
        if (
          typeof err === "object" &&
          err !== null &&
          "__authRequired" in err
        ) {
          router.push("/login");
        } else {
          console.error("내 정보 불러오기 실패", err);
          router.back();
        }
      } finally {
        setIsLoading(false);
      }
    };
    fetchUserData();
  }, [router]);

  const store = user?.store?.[0];

  if (isLoading) {
    return <p className="p-4">불러오는 중...</p>;
  }
  if (!user) {
    return (
      <div className="p-4">
        사용자 정보를 불러올 수 없습니다. 다시 시도해 주세요.
      </div>
    );
  }

  return (
    <div className="h-screen overflow-auto w-full bg-gray-100 z-10 pb-20">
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
          {store?.thumbnail ? (
            <ProfileAvatar url={store?.thumbnail} size="m" />
          ) : (
            <div>
              <Avatar type="user" size="md" />
            </div>
          )}
          <div className="flex flex-col gap-[0.125rem]">
            <p className="text-body font-bold text-gray-700">{store?.name}</p>
            <p className="text-callout text-gray-600">{store?.address}</p>
          </div>
        </div>

        <div className="flex gap-1">
          {store?.infoStoreCategory?.map((category) => (
            <Tag key={category.id} variant="default" color="green">
              {"#" + category.value}
            </Tag>
          ))}
          {store?.infoStoreType?.map((type) => (
            <Tag key={type.id} variant="default" color="green">
              {"#" + type.value}
            </Tag>
          ))}
        </div>

        <p className="text-body text-gray-700 break-keep whitespace-pre-line">
          {store?.content}
        </p>
      </div>

      {/* 탭 */}
      <TabList
        tabs={["홈", "소상팩"]}
        selected={selectedTab}
        onChange={(index) => setSelectedTab(index)}
      />

      {/* 탭 - 홈 */}
      {selectedTab === 0 && <MypageOverviewTab store={store} />}

      {/* 탭 - 협업 */}
      {selectedTab === 1 && store?.id && (
        <MypageCollaborationTab storeId={store.id} />
      )}
    </div>
  );
}

"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { MypageCollaborationTab, MypageOverviewTab } from "@/views/mypage";
import Header from "@/widgets/header/ui/Header";
import { useUserStore } from "@/entities/user";
import {
  Avatar,
  FabButton,
  mobileCtaPadding,
  ProfileAvatar,
  TabList,
  Tag,
} from "@/shared";
import toast from "react-hot-toast";

export default function MyPage() {
  const { user, isLoading } = useUserStore();
  const router = useRouter();
  const [selectedTab, setSelectedTab] = useState(0); // 탭 인덱스

  // --- 👇 바로 이 부분입니다! 리다이렉션 로직 추가 ---
  useEffect(() => {
    if (isLoading) {
      return;
    }

    if (!user) {
      toast.error("로그인이 필요한 서비스예요. 로그인 후 다시 시도해 주세요.");
      router.replace("/login");
      return;
    }

    // 상점 등록 여부 및 역할에 따른 분기 처리
    if (!user.store || user.store.length === 0) {
      if (user.role === "USER") {
        // USER 역할이지만 상점이 없는 경우 (관리자 승인 대기 중)
        toast("상점 등록 요청이 완료되었어요. 관리자 승인 대기 중입니다.", {
          icon: "⏳",
        });
        router.replace("/"); // 이전 페이지로 돌아가기
        return;
      } else if (user.role === "SOCIAL_GUEST") {
        // SOCIAL_GUEST 역할이며 상점이 없는 경우 (상점 등록 필요)
        toast("마이페이지를 이용하려면 상점 등록이 필요해요!", { icon: "🏪" });
        router.replace("/signup"); // 상점 등록 페이지로 리다이렉트
        return;
      }
    }
    // 그 외의 경우 (USER 역할이며 상점이 있는 경우)는 마이페이지 정상 접근
  }, [isLoading, user, router]);

  const store = user?.store?.[0];

  // --- 👇 렌더링 차단 로직 (깜빡임 방지) ---
  // 로딩 중이거나, 리다이렉션이 필요한 상태(user나 store가 없는 경우)일 때는
  // 로딩 화면을 보여주어 실제 페이지 내용이 잠시 보이는 것을 방지합니다.
  if (isLoading || !user || !store) {
    return <p className="p-4">불러오는 중...</p>;
  }

  return (
    <div
      className={`h-screen overflow-auto w-full bg-gray-100 z-10 ${mobileCtaPadding} scrollbar-hidden`}
    >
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
      <div className="fixed bottom-24 left-0 right-0 z-30 flex justify-center pointer-events-none">
        <div className="w-full max-w-none md:max-w-[360px] relative pointer-events-auto">
          {/* 360px 컨테이너 안에서 오른쪽 끝 배치 */}
          <div className="absolute right-4 bottom-0">
            <FabButton onClick={() => router.push("/collaborations/new")} />
          </div>
        </div>
      </div>
    </div>
  );
}

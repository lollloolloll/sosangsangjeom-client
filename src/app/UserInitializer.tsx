"use client";

import { useEffect } from "react";
import { useUserStore } from "@/entities/user/model/userStore";
import { useAuthStore } from "@/entities/auth";

export default function UserInitializer({
  children,
}: {
  children: React.ReactNode;
}) {
  const fetchUser = useUserStore((state) => state.fetchUser);

  // 시나리오 1: 앱이 처음 로드되거나 새로고침 되었을 때
  // 이 부분은 그대로 둡니다.
  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  // 시나리오 2: 사용자가 페이지 이동 없이 로그인 또는 로그아웃 했을 때
  useEffect(() => {
    // subscribe 콜백 함수를 수정합니다.
    const unsubscribe = useAuthStore.subscribe((state, prevState) => {
      if (state.accessToken !== prevState.accessToken) {
        // 로그인 시 (null -> 토큰) 에만 지연 적용
        if (state.accessToken) {
          console.log("Logged in. Fetching user after 100ms delay.");
          setTimeout(() => {
            useUserStore.getState().fetchUser();
          }, 100);
        } else {
          // 로그아웃 시 (토큰 -> null) 에는 즉시 실행
          console.log("Logged out. Clearing user immediately.");
          useUserStore.getState().fetchUser();
        }
      }
    });

    // 클린업 함수: 컴포넌트가 사라질 때 구독을 해제합니다.
    return () => {
      unsubscribe();
    };
  }, []); // 이 로직은 앱 전체 생명주기에서 단 한 번만 설정됩니다.

  return <>{children}</>;
}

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
  // localStorage의 토큰을 기반으로 사용자 정보를 가져옵니다.
  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  // 시나리오 2: 사용자가 페이지 이동 없이 로그인 또는 로그아웃 했을 때
  // authStore의 토큰 변경을 감지하여 실시간으로 사용자 정보를 업데이트합니다.
  useEffect(() => {
    const unsubscribe = useAuthStore.subscribe((state, prevState) => {
      // accessToken 상태가 변경되었을 때 (로그인: null -> 토큰, 로그아웃: 토큰 -> null)
      if (state.accessToken !== prevState.accessToken) {
        console.log("Auth token changed, re-fetching user data...");

        // fetchUser 함수는 내부적으로 토큰 유무를 확인하므로,
        // 우리는 그냥 호출만 해주면 됩니다.
        // - 토큰이 생겼으면 -> API로 유저 정보를 가져와 user 상태에 저장
        // - 토큰이 사라졌으면 -> API 호출 없이 user 상태를 null로 초기화
        useUserStore.getState().fetchUser();
      }
    });

    // 클린업 함수: 컴포넌트가 사라질 때 구독을 해제하여 메모리 누수를 방지합니다.
    return () => {
      unsubscribe();
    };
  }, []); // 이 로직은 앱 전체 생명주기에서 단 한 번만 설정됩니다.

  return <>{children}</>;
}

import "axios";

declare module "axios" {
  // 외부에서 사용하는 설정
  interface AxiosRequestConfig {
    /**
     * true면 요청 시 accessToken이 필수
     */
    requiresAuth?: boolean;
    /**
     * true면 토큰 없음/만료 시 토스트 없이 조용히 실패
     */
    silentAuthError?: boolean;
  }

  // 인터셉터 내부에서 쓰는 설정
  interface InternalAxiosRequestConfig {
    requiresAuth?: boolean;
    silentAuthError?: boolean;
  }
}

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const ua = request.headers.get("user-agent") || "";

  // 🔥 1) 구글봇이거나 검색엔진이면 온보딩 리다이렉트 비활성화
  if (
    /googlebot|bingbot|yandex|duckduckbot|naverbot|daum|baiduspider/i.test(ua)
  ) {
    return NextResponse.next();
  }
  
  const { pathname } = request.nextUrl;

  if (pathname === "/") {
    const onboardingCompleted = request.cookies.get(
      "onboarding-completed"
    )?.value;

    if (onboardingCompleted === "true") {
      return NextResponse.redirect(new URL("/home", request.url));
    }

    return NextResponse.redirect(new URL("/onboarding", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/onboarding", "/home"],
};

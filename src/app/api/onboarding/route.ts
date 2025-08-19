// app/api/onboarding/route.ts

import { NextResponse } from "next/server";

export async function POST() {
  // 성공했다는 JSON 응답 객체를 생성합니다.
  const response = NextResponse.json({ ok: true });

  // 생성한 응답 객체에 쿠키를 설정합니다.
  response.cookies.set("onboarding-completed", "true", {
    path: "/",
    maxAge: 60 * 60 * 24 * 365, // 1년
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production", // 프로덕션 환경에서만 https 적용
    httpOnly: true, // 클라이언트 자바스크립트에서 접근 불가 (보안 강화)
  });

  // 쿠키가 설정된 응답을 클라이언트에게 반환합니다.
  return response;
}

/**
 * refreshToken을 쿠키에 저장
 */
export function storeRefreshToken(token: string) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie =
    `refreshToken=${encodeURIComponent(token)};` +
    ` Path=/;` +
    ` SameSite=Strict;` +
    ` Max-Age=${60 * 60 * 24 * 7}` +
    secure;
}

export function getRefreshToken(): string | null {
  const match = document.cookie.match(new RegExp("(^| )refreshToken=([^;]+)"));
  return match ? decodeURIComponent(match[2]) : null;
}

export function removeRefreshToken() {
  document.cookie = "refreshToken=; Path=/; Max-Age=0; SameSite=Strict";
}

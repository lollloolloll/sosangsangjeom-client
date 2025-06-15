export const getSocialAuthUrl = (provider: "GOOGLE" | "KAKAO" | "NAVER") => {
  const redirectUri = process.env.NEXT_PUBLIC_REDIRECT_URI;
  const state = Math.random().toString(36).substring(2);

  switch (provider) {
    case "GOOGLE":
      return `https://accounts.google.com/o/oauth2/v2/auth?client_id=${process.env.NEXT_PUBLIC_GOOGLE_WEB_CLIENT_ID}&redirect_uri=${redirectUri}&response_type=code&scope=email profile&access_type=offline&prompt=consent`;
    case "KAKAO":
      return `https://kauth.kakao.com/oauth/authorize?client_id=${process.env.NEXT_PUBLIC_KAKAO_WEB_CLIENT_ID}&redirect_uri=${redirectUri}&response_type=code`;
    case "NAVER":
      return `https://nid.naver.com/oauth2.0/authorize?response_type=code&client_id=${process.env.NEXT_PUBLIC_NAVER_WEB_CLIENT_ID}&redirect_uri=${redirectUri}&state=${state}`;
  }
};

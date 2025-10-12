/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://shop.sosangsangjeom.com", // 실제 도메인으로 바꿔주세요
  generateRobotsTxt: true,
  sitemapSize: 5000,

  // 정적(혹은 자동으로 감지되는) 경로 처리는 transform에 작성
  transform: async (config, path) => {
    if (path === "/") {
      return {
        loc: path,
        changefreq: "daily",
        priority: 1.0,
        lastmod: new Date().toISOString(),
      };
    }
    // 기본적으로 next-sitemap이 감지한 다른 경로는 무시
    return null;
  },

  // 동적 경로는 빌드 시 API에서 받아와 추가
  additionalPaths: async (config) => {
    try {
      const res = await fetch(
        "https://api.sosangsangjeom.com/agreements?page=1&take=10",
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        }
      );

      if (!res.ok) {
        console.warn(
          "next-sitemap: collaborations API 응답이 OK가 아닙니다.",
          res.status
        );
        return [];
      }

      const json = await res.json();

      // 예시 응답 구조에 맞춰 resultCode와 data 확인
      if (!json || json.resultCode !== 200000 || !Array.isArray(json.data)) {
        console.warn(
          "next-sitemap: collaborations API 응답 형식이 예상과 다릅니다.",
          json
        );
        return [];
      }

      // id 필드로 URL 생성
      const paths = json.data.map((item) => {
        // id가 숫자일 수 있으니 문자열로 변환
        const id = String(item.id);
        return {
          loc: `/collaborations/${id}`,
          changefreq: "daily",
          priority: 0.8,
          // API에 updatedAt 같은 필드가 있다면 그걸 사용하세요. 없으면 현재 시간 사용.
          lastmod: item.updatedAt
            ? new Date(item.updatedAt).toISOString()
            : new Date().toISOString(),
        };
      });

      return paths;
    } catch (error) {
      console.error(
        "next-sitemap: collaborations 추가 경로 생성 중 오류",
        error
      );
      return [];
    }
  },

  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
  },
};

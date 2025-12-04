import "../globals.css";
import type { Metadata } from "next";
import Script from "next/script";
import GTMPageViewTracker from "@/app/providers";
import LayoutWithNav from "@/widgets/navbar";
import SplashProvider from "@/widgets/splashScreen/SplashProvider";
import { nps, pretendard, suit } from "@/shared/font";
import AppToaster from "@/shared/ui/Toaster";
import UserInitializer from "@/app/UserInitializer";
import ViewScaleWrapper from "./ViewScaleWrapper";

export const metadata: Metadata = {
  title: "소상상점",
  description: "소상공인 협업 플랫폼",
  keywords: ["소상공인 협업 플랫폼", "소상공인", "협업", "상권활성화"],
  verification: {
    other: {
      "naver-site-verification": "86ccc03b6020bbb31234b8cf4aa236afbfd367b2",
    },
  },
  openGraph: {
    title: "소상상점",
    description: "소상공인 협업 플랫폼",
    url: "https://shop.sosangsangjeom.com",
    siteName: "소상상점",
    images: [
      {
        url: "https://file.sosangsangjeom.com/images/1760253345283_Group%201000005053/original.png",
        width: 104,
        height: 81,
        alt: "소상상점",
      },
    ],
    locale: "ko_KR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://shop.sosangsangjeom.com",
  },
  viewport: "width=device-width, initial-scale=1, viewport-fit=cover",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32", type: "image/x-icon" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
    other: [
      {
        rel: "android-chrome",
        sizes: "192x192",
        url: "/android-chrome-192x192.png",
      },
      {
        rel: "android-chrome",
        sizes: "512x512",
        url: "/android-chrome-512x512.png",
      },
    ],
  },
};

const GTM_ID = "GTM-NSNMKRRZ";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ko"
      className={`${pretendard.variable} ${nps.variable} ${suit.variable}`}
    >
      <head>
        {/* dataLayer 사전 정의 (필수는 아니지만 권장) */}
        <Script id="gtm-datalayer" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];`}
        </Script>

        {/* GTM 메인 스니펫 */}
        <Script
          id="gtm"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${GTM_ID}');`,
          }}
        />
      </head>
      <body
        className="w-full h-[100dvh] font-pretendard bg-gray-100 overflow-hidden"
        style={{
          paddingTop: "env(safe-area-inset-top)",
          paddingBottom: "env(safe-area-inset-bottom)",
        }}
      >
        {/* noscript iframe은 그대로 body 최상단에 */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        <SplashProvider>
          <UserInitializer>
            <ViewScaleWrapper>
              <GTMPageViewTracker />
              <AppToaster />
              <LayoutWithNav>{children}</LayoutWithNav>
            </ViewScaleWrapper>
          </UserInitializer>
        </SplashProvider>
      </body>
    </html>
  );
}

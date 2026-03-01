import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Analytics from "@/components/Analytics";
import KakaoChat from "@/components/KakaoChat";
import "./globals.css";

const notoSansKR = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://petbooster.kr";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "펫부스터 - 반려동물 업종 전문 마케팅 구독 서비스",
    template: "%s | 펫부스터",
  },
  description:
    "펫미용·펫호텔·유치원·용품점 사장님을 위한 월 정액 마케팅. 릴스, 쇼츠, 블로그, 리뷰관리를 한 번에.",
  keywords: [
    "펫마케팅",
    "반려동물 마케팅",
    "펫미용 홍보",
    "펫호텔 마케팅",
    "소상공인 마케팅",
    "구독형 마케팅",
    "반려동물 SNS",
    "펫 릴스",
    "펫 블로그 SEO",
  ],
  openGraph: {
    title: "펫부스터 - 반려동물 업종 전문 마케팅",
    description: "월 정액으로 릴스·쇼츠·블로그·리뷰관리까지. 반려동물 사업자 전용 마케팅 파트너.",
    type: "website",
    locale: "ko_KR",
    url: BASE_URL,
    siteName: "펫부스터",
  },
  twitter: {
    card: "summary_large_image",
    title: "펫부스터 - 반려동물 업종 전문 마케팅",
    description: "월 정액으로 릴스·쇼츠·블로그·리뷰관리까지.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: BASE_URL,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <JsonLd />
        <Analytics />
      </head>
      <body className={`${notoSansKR.variable} antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <KakaoChat />
      </body>
    </html>
  );
}

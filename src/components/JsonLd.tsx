export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "펫부스터",
    description: "반려동물 업종 전문 마케팅 구독 서비스. 릴스, 쇼츠, 블로그, 리뷰관리를 월 정액으로 제공.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://petbooster.kr",
    email: "hello@petbooster.kr",
    areaServed: {
      "@type": "Country",
      name: "KR",
    },
    serviceType: "마케팅 대행",
    priceRange: "₩290,000 - ₩590,000/월",
    offers: [
      {
        "@type": "Offer",
        name: "스타터",
        price: "290000",
        priceCurrency: "KRW",
        description: "릴스/쇼츠 월 4편, 블로그 월 4편, 리뷰 가이드, 월간 리포트",
      },
      {
        "@type": "Offer",
        name: "그로스",
        price: "390000",
        priceCurrency: "KRW",
        description: "릴스/쇼츠 월 8편, 블로그 월 8편, 리뷰 관리, 전략 미팅, AI 영상",
      },
      {
        "@type": "Offer",
        name: "프리미엄",
        price: "590000",
        priceCurrency: "KRW",
        description: "릴스/쇼츠 월 12편, 블로그 월 12편, 방문 촬영, 이벤트 기획 포함",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

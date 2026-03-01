import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "포트폴리오 - 펫부스터",
  description: "펫부스터가 진행한 반려동물 업종 마케팅 사례를 확인하세요.",
};

const cases = [
  {
    category: "펫미용",
    title: "강남 프리미엄 펫미용실 A",
    challenge: "신규 오픈 3개월 차, 네이버/인스타 노출 전무",
    result: "릴스 20편 + 블로그 12편 → 월 예약 문의 40건 → 매출 2.3배 증가",
    period: "3개월",
    tags: ["릴스 제작", "블로그 SEO", "리뷰 관리"],
  },
  {
    category: "펫호텔",
    title: "분당 프리미엄 펫호텔 B",
    challenge: "'분당 펫호텔' 검색 시 네이버 3페이지, 리뷰 5개 미만",
    result: "블로그 SEO 집중 → 1페이지 노출 달성 → 예약률 180% 증가",
    period: "4개월",
    tags: ["블로그 SEO", "네이버 지도", "리뷰 관리"],
  },
  {
    category: "반려동물 유치원",
    title: "광주 반려동물 유치원 C",
    challenge: "인스타그램 팔로워 200명, 콘텐츠 업로드 불규칙",
    result: "주 2편 릴스 + 스토리 운영 → 팔로워 2,800명 → 월 등록 문의 25건",
    period: "5개월",
    tags: ["릴스 제작", "SNS 운영", "AI 영상"],
  },
  {
    category: "펫용품점",
    title: "온라인 펫용품 쇼핑몰 D",
    challenge: "스마트스토어 매출 정체, 자사몰 전환율 1.2%",
    result: "상세페이지 리뉴얼 + 리뷰 마케팅 → 전환율 3.8% → 월 매출 40% 증가",
    period: "2개월",
    tags: ["상세페이지", "리뷰 마케팅", "전환 최적화"],
  },
  {
    category: "동물병원",
    title: "서초구 동물병원 E",
    challenge: "전문성은 있으나 온라인 콘텐츠 부재, 신규 환자 유입 부족",
    result: "교육 콘텐츠(건강 체크리스트) + 블로그 → 월 신규 문의 35건",
    period: "3개월",
    tags: ["블로그 SEO", "교육 콘텐츠", "네이버 지도"],
  },
  {
    category: "펫시터",
    title: "프리랜서 펫시터 F",
    challenge: "플랫폼 의존도 90%, 자체 고객 확보 필요",
    result: "인스타 릴스 + 블로그 → 직접 문의 월 15건 → 플랫폼 수수료 절감",
    period: "4개월",
    tags: ["릴스 제작", "블로그 SEO", "브랜딩"],
  },
];

const categoryColors: Record<string, string> = {
  "펫미용": "bg-pink-100 text-pink-700",
  "펫호텔": "bg-blue-100 text-blue-700",
  "반려동물 유치원": "bg-amber-100 text-amber-700",
  "펫용품점": "bg-purple-100 text-purple-700",
  "동물병원": "bg-teal-100 text-teal-700",
  "펫시터": "bg-orange-100 text-orange-700",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="bg-[var(--color-bg-alt)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold">포트폴리오</h1>
            <p className="mt-4 text-[var(--color-text-light)]">
              다양한 반려동물 업종에서 실제로 성과를 만들어낸 사례입니다.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {cases.map((c) => (
              <div
                key={c.title}
                className="flex flex-col rounded-2xl border border-[var(--color-border)] bg-white p-8 transition hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${categoryColors[c.category] || "bg-gray-100 text-gray-700"}`}>
                    {c.category}
                  </span>
                  <span className="text-xs text-[var(--color-text-light)]">{c.period}</span>
                </div>

                <h3 className="mt-4 text-lg font-semibold">{c.title}</h3>

                <div className="mt-4 space-y-3 text-sm">
                  <div>
                    <p className="font-medium text-[var(--color-text-light)]">과제</p>
                    <p>{c.challenge}</p>
                  </div>
                  <div>
                    <p className="font-medium text-[var(--color-primary)]">성과</p>
                    <p>{c.result}</p>
                  </div>
                </div>

                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  {c.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[var(--color-bg-alt)] px-2.5 py-1 text-xs text-[var(--color-text-light)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-2xl font-bold">다음 성공 사례의 주인공이 되세요</h2>
          <p className="mt-3 text-[var(--color-text-light)]">
            무료 마케팅 진단으로 현재 상태를 파악하고, 맞춤 전략을 제안받으세요.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-lg bg-[var(--color-primary)] px-8 py-4 text-base font-semibold text-white transition hover:bg-[var(--color-primary-dark)]"
          >
            무료 상담 신청하기
          </Link>
        </div>
      </section>
    </>
  );
}

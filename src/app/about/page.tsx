import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "회사 소개 - 펫부스터",
  description: "반려동물 업종 전문 마케팅 에이전시 펫부스터를 소개합니다.",
};

const values = [
  {
    icon: "🎯",
    title: "성과 중심",
    desc: "콘텐츠 수가 아닌, 실제 문의·예약·매출 증가를 목표로 운영합니다.",
  },
  {
    icon: "🤝",
    title: "파트너십",
    desc: "일방적인 대행이 아니라, 사장님과 함께 성장하는 구독 파트너를 지향합니다.",
  },
  {
    icon: "🤖",
    title: "기술 활용",
    desc: "AI 영상 제작, 자동 자막, 데이터 분석 등 최신 기술로 비용을 낮추고 품질을 높입니다.",
  },
  {
    icon: "📊",
    title: "투명한 보고",
    desc: "매월 성과 리포트를 제공하며, 전략 미팅으로 개선 방향을 공유합니다.",
  },
];

const timeline = [
  { year: "2024", event: "펫부스터 서비스 기획 시작" },
  { year: "2024", event: "MVP 런칭 및 첫 고객사 확보" },
  { year: "2025", event: "AI 기반 콘텐츠 자동화 도입" },
  { year: "2025", event: "구독 고객 30곳 돌파" },
  { year: "2026", event: "전국 서비스 확대 및 B2B 제휴 시작" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[var(--color-bg-alt)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold">
              반려동물 사업자의<br />
              <span className="text-[var(--color-primary)]">마케팅 고민을 해결합니다</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[var(--color-text-light)]">
              펫부스터는 펫미용·펫호텔·유치원·용품점 등 반려동물 업종에 특화된
              구독형 마케팅 서비스입니다. &quot;콘텐츠를 만들어야 하는 건 알지만
              시간이 없다&quot;는 사장님들의 공통된 고민에서 출발했습니다.
            </p>
          </div>
        </div>
      </section>

      {/* Problem → Solution */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-2">
            <div className="rounded-2xl border border-red-200 bg-red-50 p-8">
              <h2 className="text-xl font-bold text-red-700">사장님들의 현실</h2>
              <ul className="mt-4 space-y-3 text-sm text-red-800">
                <li className="flex items-start gap-2"><span>❌</span> 릴스·숏폼을 올려야 하는 건 아는데 시간이 없다</li>
                <li className="flex items-start gap-2"><span>❌</span> 블로그를 써도 검색에 안 잡힌다</li>
                <li className="flex items-start gap-2"><span>❌</span> 리뷰 관리까지 할 여력이 없다</li>
                <li className="flex items-start gap-2"><span>❌</span> 광고비를 써도 효과를 모르겠다</li>
                <li className="flex items-start gap-2"><span>❌</span> 마케팅 대행사는 비싸고, 우리 업종을 모른다</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8">
              <h2 className="text-xl font-bold text-emerald-700">펫부스터의 해결 방법</h2>
              <ul className="mt-4 space-y-3 text-sm text-emerald-800">
                <li className="flex items-start gap-2"><span>✅</span> 반려동물 업종만 전문으로 → 업종 특화 콘텐츠</li>
                <li className="flex items-start gap-2"><span>✅</span> AI 도구로 제작 단가 절감 → 합리적 월 정액</li>
                <li className="flex items-start gap-2"><span>✅</span> 릴스·블로그·리뷰 통합 관리 → 원스톱 서비스</li>
                <li className="flex items-start gap-2"><span>✅</span> 월간 성과 리포트 → 투명한 ROI 확인</li>
                <li className="flex items-start gap-2"><span>✅</span> 구독형 구조 → 장기 파트너십 & 지속적 최적화</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[var(--color-bg-alt)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold">핵심 가치</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-[var(--color-border)] bg-white p-8 text-center">
                <span className="text-4xl">{v.icon}</span>
                <h3 className="mt-4 text-lg font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm text-[var(--color-text-light)]">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold">연혁</h2>
          <div className="mt-12 space-y-6">
            {timeline.map((t, i) => (
              <div key={i} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="h-4 w-4 rounded-full bg-[var(--color-primary)]" />
                  {i < timeline.length - 1 && <div className="w-0.5 grow bg-[var(--color-border)]" />}
                </div>
                <div className="pb-6">
                  <span className="text-sm font-semibold text-[var(--color-primary)]">{t.year}</span>
                  <p className="mt-1 text-sm">{t.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[var(--color-primary)] py-20 text-white">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold">함께 성장할 파트너를 찾고 있습니다</h2>
          <p className="mt-4 text-emerald-100">
            반려동물 사업의 마케팅, 펫부스터에 맡겨보세요.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-lg bg-white px-10 py-4 text-base font-semibold text-[var(--color-primary)] transition hover:bg-emerald-50"
          >
            무료 상담 신청하기
          </Link>
        </div>
      </section>
    </>
  );
}

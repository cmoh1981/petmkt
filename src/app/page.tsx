import Link from "next/link";

const features = [
  {
    icon: "🎬",
    title: "릴스·쇼츠 영상 제작",
    desc: "AI 도구(HeyGen·Vrew)를 활용해 매주 고품질 숏폼 영상을 제작하고, 인스타그램·유튜브에 업로드합니다.",
  },
  {
    icon: "📝",
    title: "블로그·검색 최적화",
    desc: "네이버·구글 SEO에 최적화된 블로그 포스팅으로 '지역+업종' 키워드 상위 노출을 만들어 드립니다.",
  },
  {
    icon: "⭐",
    title: "리뷰·평판 관리",
    desc: "네이버 지도, 카카오맵 리뷰 응대 및 긍정 리뷰 유도 전략으로 신규 고객 전환율을 높입니다.",
  },
  {
    icon: "📊",
    title: "월간 성과 리포트",
    desc: "조회수·문의 수·예약 전환율 등 핵심 지표를 매월 리포트로 제공하여 투자 대비 효과를 확인합니다.",
  },
  {
    icon: "🤖",
    title: "AI 기반 콘텐츠 자동화",
    desc: "AI 아바타 영상, 자동 자막, 텍스트 기반 편집으로 제작 단가를 낮추고 속도를 높입니다.",
  },
  {
    icon: "📱",
    title: "SNS 채널 통합 관리",
    desc: "인스타그램·유튜브·네이버 블로그를 하나의 콘텐츠 캘린더로 통합 운영합니다.",
  },
];

const stats = [
  { value: "3개월", label: "평균 성과 가시화" },
  { value: "70%+", label: "재계약률" },
  { value: "2배+", label: "평균 문의 증가" },
  { value: "100+", label: "제작 콘텐츠/월" },
];

const steps = [
  { num: "01", title: "무료 상담 신청", desc: "현재 마케팅 상태를 진단하고 맞춤 전략을 제안합니다." },
  { num: "02", title: "패키지 선택", desc: "사업 규모와 목표에 맞는 구독 패키지를 선택합니다." },
  { num: "03", title: "콘텐츠 제작·운영", desc: "전담 매니저가 영상·블로그·리뷰를 정기적으로 제작합니다." },
  { num: "04", title: "성과 확인·최적화", desc: "월간 리포트로 성과를 확인하고, 전략을 지속 개선합니다." },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[var(--color-primary-light)] via-white to-white">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-block rounded-full bg-[var(--color-primary)]/10 px-4 py-1.5 text-sm font-semibold text-[var(--color-primary)]">
              반려동물 업종 전문 마케팅
            </span>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              매출을 올리는
              <br />
              <span className="text-[var(--color-primary)]">펫 마케팅 구독 서비스</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[var(--color-text-light)]">
              펫미용·펫호텔·유치원·용품점 사장님,<br className="hidden sm:block" />
              릴스·쇼츠·블로그·리뷰관리를 <strong>월 정액</strong>으로 맡기세요.<br />
              AI 도구로 제작 단가는 낮추고, 성과는 높입니다.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="w-full rounded-lg bg-[var(--color-primary)] px-8 py-4 text-center text-base font-semibold text-white shadow-lg transition hover:bg-[var(--color-primary-dark)] sm:w-auto"
              >
                무료 상담 신청 →
              </Link>
              <Link
                href="/pricing"
                className="w-full rounded-lg border-2 border-[var(--color-primary)] px-8 py-4 text-center text-base font-semibold text-[var(--color-primary)] transition hover:bg-[var(--color-primary-light)] sm:w-auto"
              >
                요금제 보기
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-[var(--color-border)] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-bold text-[var(--color-primary)]">{s.value}</p>
              <p className="mt-1 text-sm text-[var(--color-text-light)]">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-[var(--color-bg-alt)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold">무엇을 해드리나요?</h2>
            <p className="mt-3 text-[var(--color-text-light)]">
              콘텐츠 기획부터 제작·배포·성과 분석까지, 마케팅의 모든 것을 대신합니다.
            </p>
          </div>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-[var(--color-border)] bg-white p-8 transition hover:shadow-lg"
              >
                <span className="text-4xl">{f.icon}</span>
                <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-light)]">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold">이용 절차</h2>
            <p className="mt-3 text-[var(--color-text-light)]">
              4단계로 간단하게 시작하세요.
            </p>
          </div>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.num} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-primary)] text-xl font-bold text-white">
                  {s.num}
                </div>
                <h3 className="mt-4 text-base font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-[var(--color-text-light)]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[var(--color-bg-alt)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold">고객 후기</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                name: "김OO 원장",
                biz: "강남 펫미용실",
                quote: "릴스 시작한 지 2개월 만에 예약 문의가 2배 넘게 늘었어요. 직접 할 시간이 없었는데 정말 감사합니다.",
              },
              {
                name: "이OO 대표",
                biz: "분당 펫호텔",
                quote: "블로그 SEO 효과가 확실합니다. '분당 펫호텔' 검색 시 1페이지에 노출되면서 신규 고객이 꾸준히 들어옵니다.",
              },
              {
                name: "박OO 대표",
                biz: "광주 반려동물 유치원",
                quote: "월간 리포트를 보면서 어떤 콘텐츠가 효과적인지 정확히 알 수 있어서 좋습니다. 가성비 최고에요.",
              },
            ].map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-[var(--color-border)] bg-white p-8"
              >
                <p className="text-sm leading-relaxed text-[var(--color-text-light)]">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-6">
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-xs text-[var(--color-text-light)]">{t.biz}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[var(--color-primary)] py-20 text-white">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold">지금 시작하세요</h2>
          <p className="mt-4 text-lg text-emerald-100">
            무료 마케팅 진단 후, 맞춤 전략을 제안해 드립니다.<br />
            부담 없이 상담부터 받아보세요.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-lg bg-white px-10 py-4 text-base font-semibold text-[var(--color-primary)] shadow-lg transition hover:bg-emerald-50"
          >
            무료 상담 신청하기
          </Link>
        </div>
      </section>
    </>
  );
}

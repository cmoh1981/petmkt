import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "요금제 - 펫부스터",
  description: "반려동물 업종 전문 마케팅 구독 패키지. 스타터, 그로스, 프리미엄 중 선택하세요.",
};

const plans = [
  {
    name: "스타터",
    price: "290,000",
    period: "월",
    desc: "마케팅을 처음 시작하는 소규모 매장에 적합합니다.",
    highlight: false,
    features: [
      "릴스/쇼츠 월 4편 제작",
      "블로그 포스팅 월 4편",
      "리뷰 응대 가이드 제공",
      "월간 성과 리포트",
      "카카오톡 채팅 상담",
    ],
    excluded: [
      "네이버 지도 리뷰 관리",
      "촬영 방문 서비스",
      "이벤트 기획·집행",
    ],
  },
  {
    name: "그로스",
    price: "390,000",
    period: "월",
    desc: "본격적으로 매출을 올리고 싶은 매장에 추천합니다.",
    highlight: true,
    badge: "인기",
    features: [
      "릴스/쇼츠 월 8편 제작",
      "블로그 포스팅 월 8편",
      "네이버 지도 리뷰 관리",
      "월간 성과 리포트 + 전략 미팅",
      "SNS 채널 통합 운영",
      "AI 아바타 홍보 영상 월 2편",
    ],
    excluded: [
      "촬영 방문 서비스",
      "이벤트 기획·집행",
    ],
  },
  {
    name: "프리미엄",
    price: "590,000",
    period: "월",
    desc: "풀 서비스로 마케팅 전체를 위임하고 싶은 매장.",
    highlight: false,
    features: [
      "릴스/쇼츠 월 12편 제작",
      "블로그 포스팅 월 12편",
      "네이버 지도 리뷰 관리",
      "월간 리포트 + 격주 전략 미팅",
      "SNS 채널 통합 운영",
      "AI 아바타 홍보 영상 월 4편",
      "월 1회 방문 촬영",
      "이벤트 기획·집행 월 1회",
    ],
    excluded: [],
  },
];

const addons = [
  { name: "추가 릴스/쇼츠 1편", price: "30,000원" },
  { name: "추가 블로그 포스팅 1편", price: "25,000원" },
  { name: "상세페이지 제작", price: "150,000원~" },
  { name: "이벤트 기획·집행(1회)", price: "200,000원~" },
  { name: "추가 방문 촬영(1회)", price: "100,000원" },
];

export default function PricingPage() {
  return (
    <>
      <section className="bg-[var(--color-bg-alt)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold">요금제</h1>
            <p className="mt-4 text-[var(--color-text-light)]">
              사업 규모와 목표에 맞는 패키지를 선택하세요. 모든 패키지는 월 단위 구독이며, 언제든 해지 가능합니다.
            </p>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl border p-8 ${
                  plan.highlight
                    ? "border-[var(--color-primary)] bg-white shadow-xl ring-2 ring-[var(--color-primary)]"
                    : "border-[var(--color-border)] bg-white"
                }`}
              >
                {plan.highlight && plan.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[var(--color-primary)] px-4 py-1 text-xs font-bold text-white">
                    {plan.badge}
                  </span>
                )}
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p className="mt-2 text-sm text-[var(--color-text-light)]">{plan.desc}</p>
                <div className="mt-6 flex items-end gap-1">
                  <span className="text-4xl font-bold text-[var(--color-primary)]">{plan.price}</span>
                  <span className="mb-1 text-sm text-[var(--color-text-light)]">원/{plan.period}</span>
                </div>
                <p className="mt-1 text-xs text-[var(--color-text-light)]">부가세 별도</p>

                <ul className="mt-8 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <span className="mt-0.5 text-[var(--color-primary)]">✓</span>
                      {f}
                    </li>
                  ))}
                  {plan.excluded.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-slate-400 line-through">
                      <span className="mt-0.5">✗</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className={`mt-8 block rounded-lg py-3 text-center text-sm font-semibold transition ${
                    plan.highlight
                      ? "bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)]"
                      : "border-2 border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary-light)]"
                  }`}
                >
                  이 패키지로 시작하기
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold">추가 옵션 (업셀)</h2>
          <p className="mt-2 text-center text-sm text-[var(--color-text-light)]">
            기본 패키지에 필요한 서비스를 추가할 수 있습니다.
          </p>
          <div className="mt-10 overflow-hidden rounded-xl border border-[var(--color-border)]">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[var(--color-bg-alt)]">
                  <th className="px-6 py-3 text-left font-semibold">서비스</th>
                  <th className="px-6 py-3 text-right font-semibold">가격</th>
                </tr>
              </thead>
              <tbody>
                {addons.map((a) => (
                  <tr key={a.name} className="border-t border-[var(--color-border)]">
                    <td className="px-6 py-3">{a.name}</td>
                    <td className="px-6 py-3 text-right font-medium">{a.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[var(--color-bg-alt)] py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold">자주 묻는 질문</h2>
          <div className="mt-10 space-y-6">
            {[
              {
                q: "최소 계약 기간이 있나요?",
                a: "최소 계약 기간은 3개월입니다. 3개월 이후에는 언제든 해지 가능합니다. 해지 시 다음 결제일 전까지 알려주시면 됩니다.",
              },
              {
                q: "결제는 어떻게 하나요?",
                a: "월 정기 카드 결제(자동결제)로 운영됩니다. 세금계산서 발행이 가능합니다.",
              },
              {
                q: "성과가 없으면 환불되나요?",
                a: "마케팅 특성상 성과 보장은 어렵지만, 3개월 내 콘텐츠 납품이 되지 않은 경우 미납품분에 대해 환불 처리됩니다. 자세한 내용은 이용약관을 참고해 주세요.",
              },
              {
                q: "서울 외 지역도 가능한가요?",
                a: "네. 원격으로 운영되므로 전국 어디서나 가능합니다. 방문 촬영(프리미엄)은 수도권 기준이며, 지방은 출장비가 별도입니다.",
              },
            ].map((faq) => (
              <div
                key={faq.q}
                className="rounded-xl border border-[var(--color-border)] bg-white p-6"
              >
                <h3 className="font-semibold">{faq.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-light)]">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "이용약관 - 펫부스터",
  description: "펫부스터 서비스 이용약관 및 환불 정책",
};

export default function TermsPage() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold">이용약관</h1>
        <p className="mt-2 text-sm text-[var(--color-text-light)]">시행일: 2026년 3월 1일</p>

        <div className="mt-10 space-y-10 text-sm leading-relaxed text-[var(--color-text)]">
          <article>
            <h2 className="text-lg font-semibold">제1조 (목적)</h2>
            <p className="mt-2">
              이 약관은 펫부스터(이하 &quot;회사&quot;)가 운영하는 웹사이트(이하 &quot;사이트&quot;)에서 제공하는
              마케팅 구독 서비스(이하 &quot;서비스&quot;)의 이용 조건 및 절차, 회사와 이용자(이하 &quot;회원&quot;)의
              권리·의무 및 책임사항을 규정함을 목적으로 합니다.
            </p>
          </article>

          <article>
            <h2 className="text-lg font-semibold">제2조 (정의)</h2>
            <ol className="mt-2 list-inside list-decimal space-y-1">
              <li>&quot;서비스&quot;란 회사가 제공하는 콘텐츠 제작, SNS 운영, 리뷰 관리 등 마케팅 관련 일체의 서비스를 말합니다.</li>
              <li>&quot;회원&quot;이란 본 약관에 동의하고 회사와 서비스 이용 계약을 체결한 사업자를 말합니다.</li>
              <li>&quot;구독&quot;이란 월 단위로 서비스를 제공받고 정기적으로 이용료를 결제하는 방식을 말합니다.</li>
            </ol>
          </article>

          <article>
            <h2 className="text-lg font-semibold">제3조 (약관의 효력 및 변경)</h2>
            <ol className="mt-2 list-inside list-decimal space-y-1">
              <li>본 약관은 사이트에 게시함으로써 효력이 발생합니다.</li>
              <li>회사는 관련 법령에 위배되지 않는 범위에서 약관을 변경할 수 있으며, 변경 시 적용일 7일 전에 사이트에 공지합니다.</li>
              <li>변경된 약관에 동의하지 않는 회원은 서비스 이용을 중단하고 해지할 수 있습니다.</li>
            </ol>
          </article>

          <article>
            <h2 className="text-lg font-semibold">제4조 (서비스 이용 계약 체결)</h2>
            <ol className="mt-2 list-inside list-decimal space-y-1">
              <li>이용 계약은 회원이 약관에 동의하고, 회사가 승인한 때에 성립합니다.</li>
              <li>회사는 다음의 경우 승인을 거부하거나 유보할 수 있습니다: 허위 정보 기재, 기술적 지장, 기타 회사가 필요하다고 인정하는 경우.</li>
            </ol>
          </article>

          <article>
            <h2 className="text-lg font-semibold">제5조 (서비스의 내용)</h2>
            <ol className="mt-2 list-inside list-decimal space-y-1">
              <li>회사는 회원이 선택한 패키지(스타터/그로스/프리미엄)에 따른 콘텐츠 제작 및 마케팅 서비스를 제공합니다.</li>
              <li>서비스의 구체적인 범위, 수량, 납품 일정은 패키지 설명 및 개별 계약에 따릅니다.</li>
              <li>회사는 서비스 품질 향상을 위해 AI 도구를 활용할 수 있으며, 이를 회원에게 고지합니다.</li>
            </ol>
          </article>

          <article>
            <h2 className="text-lg font-semibold">제6조 (요금 및 결제)</h2>
            <ol className="mt-2 list-inside list-decimal space-y-1">
              <li>서비스 요금은 사이트에 게시된 패키지별 요금에 따르며, 부가세는 별도입니다.</li>
              <li>결제는 월 정기 카드 결제(자동결제) 방식으로 이루어집니다.</li>
              <li>결제일은 최초 결제일 기준 매월 동일일이며, 해당일이 없는 경우 말일에 결제됩니다.</li>
            </ol>
          </article>

          <article>
            <h2 className="text-lg font-semibold">제7조 (환불 정책)</h2>
            <ol className="mt-2 list-inside list-decimal space-y-1">
              <li><strong>최소 이용 기간</strong>: 서비스의 최소 이용 기간은 3개월입니다.</li>
              <li><strong>중도 해지</strong>: 최소 이용 기간 내 해지 시, 이미 납품된 콘텐츠/서비스에 해당하는 금액을 공제한 후 잔액을 환불합니다.</li>
              <li><strong>미납품 환불</strong>: 회사의 귀책사유로 약정된 콘텐츠가 납품되지 않은 경우, 해당 건수에 비례하여 환불합니다.</li>
              <li><strong>환불 절차</strong>: 환불 요청은 이메일(hello@petbooster.kr)로 접수하며, 접수일로부터 영업일 기준 7일 이내에 처리합니다.</li>
              <li><strong>환불 불가</strong>: 이미 제작·납품 완료된 콘텐츠에 대해서는 환불이 불가합니다.</li>
            </ol>
          </article>

          <article>
            <h2 className="text-lg font-semibold">제8조 (해지)</h2>
            <ol className="mt-2 list-inside list-decimal space-y-1">
              <li>최소 이용 기간 이후, 회원은 다음 결제일 7일 전까지 해지를 신청할 수 있습니다.</li>
              <li>해지 신청은 사이트 내 문의 또는 이메일로 가능합니다.</li>
              <li>해지 시 현재 결제 기간의 서비스는 종료일까지 제공됩니다.</li>
            </ol>
          </article>

          <article>
            <h2 className="text-lg font-semibold">제9조 (회원의 의무)</h2>
            <ol className="mt-2 list-inside list-decimal space-y-1">
              <li>회원은 콘텐츠 제작에 필요한 자료(사진, 매장 정보 등)를 회사에 적시에 제공해야 합니다.</li>
              <li>회원이 자료 제공을 지연하여 납품이 늦어진 경우, 회사는 책임을 지지 않습니다.</li>
              <li>회원은 서비스를 이용하여 법령에 위반되는 행위를 하여서는 안 됩니다.</li>
            </ol>
          </article>

          <article>
            <h2 className="text-lg font-semibold">제10조 (지적재산권)</h2>
            <ol className="mt-2 list-inside list-decimal space-y-1">
              <li>서비스 기간 중 제작된 콘텐츠의 저작권은 회사에 있으나, 회원은 마케팅 목적으로 자유롭게 사용할 수 있습니다.</li>
              <li>서비스 해지 후에도 이미 납품된 콘텐츠는 회원이 계속 사용할 수 있습니다.</li>
            </ol>
          </article>

          <article>
            <h2 className="text-lg font-semibold">제11조 (면책)</h2>
            <ol className="mt-2 list-inside list-decimal space-y-1">
              <li>회사는 마케팅 서비스의 결과(매출, 문의 수 등)를 보장하지 않습니다.</li>
              <li>천재지변, 시스템 장애 등 불가항력적 사유로 서비스를 제공하지 못할 경우 회사는 책임을 지지 않습니다.</li>
            </ol>
          </article>

          <article>
            <h2 className="text-lg font-semibold">제12조 (분쟁 해결)</h2>
            <p className="mt-2">
              본 약관에 관한 분쟁은 대한민국 법률에 따르며, 회사 소재지를 관할하는 법원을 제1심 관할 법원으로 합니다.
            </p>
          </article>

          <article>
            <h2 className="text-lg font-semibold">부칙</h2>
            <p className="mt-2">본 약관은 2026년 3월 1일부터 시행합니다.</p>
          </article>
        </div>
      </div>
    </section>
  );
}

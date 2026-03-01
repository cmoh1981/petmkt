import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "개인정보처리방침 - 펫부스터",
  description: "펫부스터 개인정보처리방침",
};

export default function PrivacyPage() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold">개인정보처리방침</h1>
        <p className="mt-2 text-sm text-[var(--color-text-light)]">시행일: 2026년 3월 1일</p>

        <div className="mt-10 space-y-10 text-sm leading-relaxed text-[var(--color-text)]">
          <article>
            <p>
              펫부스터(이하 &quot;회사&quot;)는 「개인정보 보호법」 등 관련 법령에 따라 이용자의 개인정보를
              보호하고, 이와 관련한 고충을 신속하게 처리하기 위하여 다음과 같이 개인정보처리방침을 수립·공개합니다.
            </p>
          </article>

          <article>
            <h2 className="text-lg font-semibold">제1조 (수집하는 개인정보 항목 및 수집 방법)</h2>
            <div className="mt-3 overflow-hidden rounded-lg border border-[var(--color-border)]">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[var(--color-bg-alt)]">
                    <th className="px-4 py-2 text-left font-semibold">수집 목적</th>
                    <th className="px-4 py-2 text-left font-semibold">수집 항목</th>
                    <th className="px-4 py-2 text-left font-semibold">보유 기간</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-[var(--color-border)]">
                    <td className="px-4 py-2">상담 문의 처리</td>
                    <td className="px-4 py-2">이름, 연락처, 이메일, 상호명, 업종, 지역</td>
                    <td className="px-4 py-2">상담 완료 후 3개월</td>
                  </tr>
                  <tr className="border-t border-[var(--color-border)]">
                    <td className="px-4 py-2">서비스 이용 계약</td>
                    <td className="px-4 py-2">이름, 연락처, 이메일, 사업자등록번호, 결제 정보</td>
                    <td className="px-4 py-2">계약 종료 후 5년 (전자상거래법)</td>
                  </tr>
                  <tr className="border-t border-[var(--color-border)]">
                    <td className="px-4 py-2">마케팅(선택)</td>
                    <td className="px-4 py-2">이메일</td>
                    <td className="px-4 py-2">동의 철회 시까지</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2">수집 방법: 웹사이트 문의 폼, 이메일, 카카오톡 상담</p>
          </article>

          <article>
            <h2 className="text-lg font-semibold">제2조 (개인정보의 처리 목적)</h2>
            <ul className="mt-2 list-inside list-disc space-y-1">
              <li>상담 문의 접수 및 회신</li>
              <li>서비스 이용 계약 체결 및 이행</li>
              <li>요금 결제 및 정산</li>
              <li>서비스 개선 및 마케팅 정보 제공(동의 시)</li>
            </ul>
          </article>

          <article>
            <h2 className="text-lg font-semibold">제3조 (개인정보의 제3자 제공)</h2>
            <p className="mt-2">
              회사는 원칙적으로 이용자의 개인정보를 제3자에게 제공하지 않습니다. 다만, 다음의 경우에는 예외로 합니다:
            </p>
            <ul className="mt-2 list-inside list-disc space-y-1">
              <li>이용자의 사전 동의가 있는 경우</li>
              <li>법령의 규정에 따른 경우</li>
            </ul>
          </article>

          <article>
            <h2 className="text-lg font-semibold">제4조 (개인정보 처리 위탁)</h2>
            <div className="mt-3 overflow-hidden rounded-lg border border-[var(--color-border)]">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[var(--color-bg-alt)]">
                    <th className="px-4 py-2 text-left font-semibold">수탁자</th>
                    <th className="px-4 py-2 text-left font-semibold">위탁 업무</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-[var(--color-border)]">
                    <td className="px-4 py-2">토스페이먼츠(주)</td>
                    <td className="px-4 py-2">결제 처리</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </article>

          <article>
            <h2 className="text-lg font-semibold">제5조 (이용자의 권리 및 행사 방법)</h2>
            <ul className="mt-2 list-inside list-disc space-y-1">
              <li>이용자는 언제든지 개인정보의 열람, 정정, 삭제, 처리 정지를 요구할 수 있습니다.</li>
              <li>권리 행사는 이메일(hello@petbooster.kr)로 요청할 수 있으며, 회사는 지체 없이 조치합니다.</li>
            </ul>
          </article>

          <article>
            <h2 className="text-lg font-semibold">제6조 (개인정보의 파기)</h2>
            <ul className="mt-2 list-inside list-disc space-y-1">
              <li>보유 기간이 경과한 개인정보는 지체 없이 파기합니다.</li>
              <li>전자적 파일은 복구할 수 없는 방법으로 영구 삭제하며, 종이 문서는 분쇄 또는 소각합니다.</li>
            </ul>
          </article>

          <article>
            <h2 className="text-lg font-semibold">제7조 (개인정보의 안전성 확보 조치)</h2>
            <ul className="mt-2 list-inside list-disc space-y-1">
              <li>개인정보에 대한 접근 권한 제한</li>
              <li>개인정보의 암호화(비밀번호, 결제 정보 등)</li>
              <li>해킹 등에 대비한 보안 프로그램 설치 및 갱신</li>
              <li>개인정보 취급 직원의 최소화 및 교육</li>
            </ul>
          </article>

          <article>
            <h2 className="text-lg font-semibold">제8조 (쿠키의 사용)</h2>
            <p className="mt-2">
              회사는 웹사이트 이용 편의를 위해 쿠키를 사용할 수 있습니다. 이용자는 브라우저 설정을 통해
              쿠키 저장을 거부할 수 있으나, 일부 서비스 이용에 제한이 있을 수 있습니다.
            </p>
          </article>

          <article>
            <h2 className="text-lg font-semibold">제9조 (개인정보 보호 책임자)</h2>
            <ul className="mt-2 list-inside list-disc space-y-1">
              <li>성명: OOO</li>
              <li>직위: 대표</li>
              <li>이메일: privacy@petbooster.kr</li>
              <li>전화: 000-0000-0000</li>
            </ul>
          </article>

          <article>
            <h2 className="text-lg font-semibold">제10조 (권익침해 구제방법)</h2>
            <p className="mt-2">개인정보 침해에 대한 상담이 필요한 경우 아래 기관에 문의하실 수 있습니다:</p>
            <ul className="mt-2 list-inside list-disc space-y-1">
              <li>개인정보침해신고센터 (privacy.kisa.or.kr / 118)</li>
              <li>대검찰청 사이버수사과 (spo.go.kr / 1301)</li>
              <li>경찰청 사이버수사국 (ecrm.police.go.kr / 182)</li>
            </ul>
          </article>

          <article>
            <h2 className="text-lg font-semibold">부칙</h2>
            <p className="mt-2">본 개인정보처리방침은 2026년 3월 1일부터 시행합니다.</p>
          </article>
        </div>
      </div>
    </section>
  );
}

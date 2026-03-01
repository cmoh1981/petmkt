import Link from "next/link";

const footerLinks = [
  {
    title: "서비스",
    links: [
      { href: "/pricing", label: "요금제" },
      { href: "/portfolio", label: "포트폴리오" },
      { href: "/contact", label: "문의하기" },
    ],
  },
  {
    title: "회사",
    links: [
      { href: "/about", label: "회사 소개" },
      { href: "/terms", label: "이용약관" },
      { href: "/privacy", label: "개인정보처리방침" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg-dark)] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Link href="/" className="flex items-center gap-2 text-xl font-bold">
              <span className="text-2xl">🐾</span>
              <span>펫부스터</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              반려동물 업종 전문 마케팅 파트너.<br />
              릴스·쇼츠·블로그·리뷰관리를 월 정액으로 제공합니다.
            </p>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-300">
                {group.title}
              </h3>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 transition hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-slate-700 pt-8">
          <div className="text-xs leading-relaxed text-slate-500">
            <p>상호: 펫부스터 | 대표: OOO | 사업자등록번호: 000-00-00000</p>
            <p>통신판매업신고: 제0000-서울OO-0000호</p>
            <p>주소: 대한민국 | 이메일: hello@petbooster.kr | 전화: 000-0000-0000</p>
            <p className="mt-2">&copy; {new Date().getFullYear()} 펫부스터. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

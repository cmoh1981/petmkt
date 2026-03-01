import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center py-20">
      <div className="mx-auto max-w-md text-center">
        <p className="text-6xl font-bold text-[var(--color-primary)]">404</p>
        <h1 className="mt-4 text-2xl font-bold">페이지를 찾을 수 없습니다</h1>
        <p className="mt-3 text-[var(--color-text-light)]">
          요청하신 페이지가 존재하지 않거나 이동되었습니다.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-lg bg-[var(--color-primary)] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-primary-dark)]"
        >
          홈으로 돌아가기
        </Link>
      </div>
    </section>
  );
}

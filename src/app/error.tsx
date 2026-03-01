"use client";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="flex min-h-[60vh] items-center justify-center py-20">
      <div className="mx-auto max-w-md text-center">
        <p className="text-5xl">&#x26A0;&#xFE0F;</p>
        <h1 className="mt-4 text-2xl font-bold">문제가 발생했습니다</h1>
        <p className="mt-3 text-sm text-[var(--color-text-light)]">
          {error.message || "일시적인 오류입니다. 잠시 후 다시 시도해 주세요."}
        </p>
        <button
          onClick={reset}
          className="mt-8 inline-block rounded-lg bg-[var(--color-primary)] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-primary-dark)]"
        >
          다시 시도
        </button>
      </div>
    </section>
  );
}

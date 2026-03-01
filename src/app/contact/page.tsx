"use client";

import Link from "next/link";
import { useState } from "react";

const bizTypes = [
  "펫미용",
  "펫호텔",
  "반려동물 유치원",
  "펫용품점",
  "동물병원",
  "펫시터/돌봄",
  "기타",
];

const budgets = [
  "월 30만원 미만",
  "월 30~50만원",
  "월 50~100만원",
  "월 100만원 이상",
  "아직 미정",
];

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactPage() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok) {
        setErrorMsg(json.error || "오류가 발생했습니다.");
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setErrorMsg("네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <section className="flex min-h-[60vh] items-center justify-center py-20">
        <div className="mx-auto max-w-md text-center">
          <span className="text-5xl">&#x2705;</span>
          <h1 className="mt-6 text-2xl font-bold">상담 신청이 완료되었습니다!</h1>
          <p className="mt-3 text-[var(--color-text-light)]">
            영업일 기준 1일 이내에 연락드리겠습니다.<br />
            빠른 상담을 원하시면 카카오톡으로 문의해 주세요.
          </p>
          <Link
            href="/"
            className="mt-8 inline-block rounded-lg bg-[var(--color-primary)] px-8 py-3 text-sm font-semibold text-white"
          >
            홈으로 돌아가기
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold">무료 상담 신청</h1>
          <p className="mt-4 text-[var(--color-text-light)]">
            아래 양식을 작성해 주시면, 현재 마케팅 상태를 진단하고 맞춤 전략을 무료로 제안해 드립니다.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-12 space-y-6">
          {status === "error" && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {errorMsg}
            </div>
          )}

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
                이름 / 담당자명 <span className="text-red-500">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="w-full rounded-lg border border-[var(--color-border)] px-4 py-3 text-sm outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)]"
                placeholder="홍길동"
              />
            </div>
            <div>
              <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">
                연락처 <span className="text-red-500">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                pattern="[\d\-+() ]{8,20}"
                title="올바른 전화번호를 입력하세요"
                className="w-full rounded-lg border border-[var(--color-border)] px-4 py-3 text-sm outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)]"
                placeholder="010-0000-0000"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
              이메일
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="w-full rounded-lg border border-[var(--color-border)] px-4 py-3 text-sm outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)]"
              placeholder="example@email.com"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="bizName" className="mb-1.5 block text-sm font-medium">
                상호명 <span className="text-red-500">*</span>
              </label>
              <input
                id="bizName"
                name="bizName"
                type="text"
                required
                className="w-full rounded-lg border border-[var(--color-border)] px-4 py-3 text-sm outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)]"
                placeholder="OO 펫미용실"
              />
            </div>
            <div>
              <label htmlFor="bizType" className="mb-1.5 block text-sm font-medium">
                업종 <span className="text-red-500">*</span>
              </label>
              <select
                id="bizType"
                name="bizType"
                required
                className="w-full rounded-lg border border-[var(--color-border)] px-4 py-3 text-sm outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)]"
                defaultValue=""
              >
                <option value="" disabled>업종을 선택하세요</option>
                {bizTypes.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="location" className="mb-1.5 block text-sm font-medium">
              매장 위치 (지역)
            </label>
            <input
              id="location"
              name="location"
              type="text"
              className="w-full rounded-lg border border-[var(--color-border)] px-4 py-3 text-sm outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)]"
              placeholder="서울 강남구 / 광주 북구 등"
            />
          </div>

          <div>
            <label htmlFor="budget" className="mb-1.5 block text-sm font-medium">
              마케팅 예산
            </label>
            <select
              id="budget"
              name="budget"
              className="w-full rounded-lg border border-[var(--color-border)] px-4 py-3 text-sm outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)]"
              defaultValue=""
            >
              <option value="" disabled>예산 범위를 선택하세요</option>
              {budgets.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
              문의 내용
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              className="w-full rounded-lg border border-[var(--color-border)] px-4 py-3 text-sm outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)]"
              placeholder="현재 마케팅 현황, 고민, 원하시는 서비스 등을 자유롭게 작성해 주세요."
            />
          </div>

          <div className="flex items-start gap-3">
            <input
              id="privacy"
              name="privacy"
              type="checkbox"
              required
              className="mt-1 h-4 w-4 rounded border-[var(--color-border)]"
            />
            <label htmlFor="privacy" className="text-sm text-[var(--color-text-light)]">
              <a href="/privacy" className="underline">개인정보처리방침</a>에 동의합니다.
              상담 목적으로 이름, 연락처, 이메일을 수집하며, 상담 완료 후 3개월 이내 파기합니다.
              <span className="text-red-500"> *</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full rounded-lg bg-[var(--color-primary)] py-4 text-base font-semibold text-white transition hover:bg-[var(--color-primary-dark)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "submitting" ? "전송 중..." : "무료 상담 신청하기"}
          </button>
        </form>

        <div className="mt-12 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-alt)] p-6 text-center text-sm text-[var(--color-text-light)]">
          <p className="font-medium text-[var(--color-text)]">빠른 상담</p>
          <p className="mt-1">카카오톡: @펫부스터 | 이메일: hello@petbooster.kr</p>
          <p>운영시간: 평일 10:00~18:00</p>
        </div>
      </div>
    </section>
  );
}

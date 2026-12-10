'use client';

import Link from 'next/link';
import { useEffect } from 'react';

interface ErrorPageProps {
  error: unknown;
  retry: () => void;
}

export default function ErrorPage({ error, retry }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section
      role="alert"
      className="mx-auto flex min-h-[calc(100vh-80px)] max-w-content flex-col items-center justify-center px-4 py-16 text-center sm:px-6 lg:px-10"
    >
      <p className="text-sm font-semibold text-forest">오류가 발생했습니다</p>
      <h1 className="mt-2 text-2xl font-bold text-ink md:text-3xl">
        페이지를 불러오지 못했습니다
      </h1>
      <p className="mt-3 max-w-md text-[15px] text-ink-secondary md:text-base">
        일시적인 문제가 발생했습니다. 다시 시도하거나 홈으로 이동해 주세요.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={retry}
          className="inline-flex items-center justify-center rounded-full bg-forest px-6 py-3 text-sm font-semibold text-ink-inverse transition-colors duration-150 hover:bg-forest/90 active:bg-forest/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          다시 시도
        </button>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-surface-secondary active:bg-border/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          홈으로 이동
        </Link>
      </div>
    </section>
  );
}

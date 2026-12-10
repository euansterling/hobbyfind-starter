import Link from 'next/link';
import { Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-80px)] max-w-content flex-col items-center justify-center px-4 py-16 text-center sm:px-6 lg:px-10">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-light text-forest">
        <Compass className="h-7 w-7" aria-hidden="true" />
      </div>
      <p className="mt-5 text-sm font-semibold text-accent">404</p>
      <h1 className="mt-1 text-2xl font-bold text-ink md:text-3xl">
        페이지를 찾을 수 없습니다
      </h1>
      <p className="mt-3 max-w-md text-[15px] text-ink-secondary md:text-base">
        요청하신 경로가 존재하지 않거나 잘못된 카테고리 주소입니다. 홈에서 전체
        취미를 탐색해 보세요.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center justify-center rounded-full bg-forest px-6 py-3 text-sm font-semibold text-ink-inverse transition-colors duration-150 hover:bg-forest/90 active:bg-forest/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        홈으로 돌아가기
      </Link>
    </div>
  );
}

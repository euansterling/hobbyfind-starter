'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CATEGORY_LIST } from '@/data/hobbies';
import { cn } from '@/lib/utils';

/**
 * 모든 페이지 상단에 고정 표시되는 공통 내비게이션 바.
 */
export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 h-[72px] border-b border-border bg-background/95 backdrop-blur-sm md:h-20">
      <div className="mx-auto flex h-full max-w-content items-center justify-between px-4 sm:px-6 lg:px-10">
        <Link
          href="/"
          className="text-base font-bold tracking-tight text-forest transition-colors duration-150 hover:text-forest/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:text-lg"
        >
          HobbyFind-Starter
        </Link>

        <nav aria-label="카테고리 메뉴" className="flex items-center gap-1 sm:gap-2">
          {CATEGORY_LIST.map((category) => {
            const href = `/category/${category.slug}`;
            const isActive = pathname === href;

            return (
              <Link
                key={category.slug}
                href={href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'rounded-full px-3 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:px-4',
                  isActive
                    ? 'bg-forest text-ink-inverse'
                    : 'text-ink hover:bg-sage/30 active:bg-sage/50'
                )}
              >
                {category.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

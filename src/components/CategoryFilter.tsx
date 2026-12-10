'use client';

import Link from 'next/link';
import { CATEGORY_LIST, CategorySlug } from '@/data/hobbies';
import { cn } from '@/lib/utils';

export type FilterValue = 'all' | CategorySlug;

interface FilterOption {
  value: FilterValue;
  label: string;
}

const FILTER_OPTIONS: readonly FilterOption[] = [
  { value: 'all', label: '전체' },
  ...CATEGORY_LIST.map((category) => ({
    value: category.slug,
    label: category.label,
  })),
];

const ACTIVE_CHIP_CLASS: Record<FilterValue, string> = {
  all: 'border-forest bg-forest text-ink-inverse',
  sports:
    'border-category-sports-foreground bg-category-sports-bg text-category-sports-foreground',
  intellectual:
    'border-category-intellectual-foreground bg-category-intellectual-bg text-category-intellectual-foreground',
  artistic:
    'border-category-artistic-foreground bg-category-artistic-bg text-category-artistic-foreground',
};

const INACTIVE_CHIP_CLASS: Record<FilterValue, string> = {
  all: 'border-border bg-surface text-ink hover:bg-surface-secondary',
  sports:
    'border-border bg-surface text-ink hover:border-category-sports-foreground/40 hover:bg-category-sports-bg hover:text-category-sports-foreground',
  intellectual:
    'border-border bg-surface text-ink hover:border-category-intellectual-foreground/40 hover:bg-category-intellectual-bg hover:text-category-intellectual-foreground',
  artistic:
    'border-border bg-surface text-ink hover:border-category-artistic-foreground/40 hover:bg-category-artistic-bg hover:text-category-artistic-foreground',
};

const BASE_CHIP_CLASS =
  'inline-flex items-center justify-center rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';

interface CategoryFilterProps {
  current: FilterValue;
  mode: 'state' | 'link';
  onSelect?: (value: FilterValue) => void;
}

/**
 * 루트(제자리 상태 필터)와 카테고리 페이지(라우트 이동 필터)에서 공용으로 사용하는 필터 칩 목록.
 */
export default function CategoryFilter({
  current,
  mode,
  onSelect,
}: CategoryFilterProps) {
  return (
    <div
      role="group"
      aria-label="카테고리 필터"
      className="flex flex-wrap items-center gap-2 sm:gap-3"
    >
      {FILTER_OPTIONS.map((option) => {
        const isActive = current === option.value;
        const chipClass = cn(
          BASE_CHIP_CLASS,
          isActive
            ? ACTIVE_CHIP_CLASS[option.value]
            : INACTIVE_CHIP_CLASS[option.value]
        );

        if (mode === 'link') {
          const href =
            option.value === 'all' ? '/' : `/category/${option.value}`;

          return (
            <Link
              key={option.value}
              href={href}
              aria-current={isActive ? 'page' : undefined}
              className={chipClass}
            >
              {option.label}
            </Link>
          );
        }

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelect?.(option.value)}
            className={chipClass}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

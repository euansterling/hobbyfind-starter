import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { CategoryMeta, CategorySlug } from '@/data/hobbies';
import { cn } from '@/lib/utils';

const CATEGORY_PILL_CLASS: Record<CategorySlug, string> = {
  sports: 'bg-category-sports-bg text-category-sports-foreground',
  intellectual:
    'bg-category-intellectual-bg text-category-intellectual-foreground',
  artistic: 'bg-category-artistic-bg text-category-artistic-foreground',
};

interface CategoryHeaderProps {
  category: CategoryMeta;
}

/**
 * 카테고리 전용 페이지 상단에 카테고리명, 소개 문구, 홈 복귀 링크를 표시한다.
 */
export default function CategoryHeader({ category }: CategoryHeaderProps) {
  return (
    <section className="mb-8 border-b border-border pb-6 md:mb-10 md:pb-8">
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium text-ink-secondary transition-colors duration-150 hover:bg-surface-secondary hover:text-ink active:bg-border/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>홈으로 돌아가기</span>
      </Link>

      <div className="mt-4 flex flex-col gap-2">
        <span
          className={cn(
            'w-fit rounded-full px-3 py-1 text-xs font-semibold',
            CATEGORY_PILL_CLASS[category.slug]
          )}
        >
          카테고리
        </span>
        <h1 className="text-[30px] font-bold leading-tight text-ink md:text-[40px]">
          {category.label}
        </h1>
        <p className="text-[15px] text-ink-secondary md:text-base">
          {category.description}
        </p>
      </div>
    </section>
  );
}

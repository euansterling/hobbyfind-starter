import Image from 'next/image';
import { CategorySlug, Hobby, getCategoryMeta } from '@/data/hobbies';
import { cn } from '@/lib/utils';

const CATEGORY_BADGE_CLASS: Record<CategorySlug, string> = {
  sports: 'bg-category-sports-bg text-category-sports',
  intellectual: 'bg-category-intellectual-bg text-category-intellectual',
  artistic: 'bg-category-artistic-bg text-category-artistic',
};

interface HobbyCardProps {
  hobby: Hobby;
  /** LCP(Largest Contentful Paint) 대상 이미지의 우선 로딩 여부 */
  priority?: boolean;
}

/**
 * 개별 취미 정보를 표시하는 비클릭 정보 카드.
 */
export default function HobbyCard({ hobby, priority = false }: HobbyCardProps) {
  const categoryMeta = getCategoryMeta(hobby.category);

  return (
    <article className="group overflow-hidden rounded-2xl border border-border bg-surface transition-shadow duration-200 hover:shadow-md">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-secondary">
        <Image
          src={hobby.thumbnail}
          alt={`${hobby.name} 취미 썸네일`}
          fill
          priority={priority}
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="p-4">
        <span
          className={cn(
            'inline-block rounded-full px-2.5 py-0.5 text-xs font-medium',
            CATEGORY_BADGE_CLASS[hobby.category]
          )}
        >
          {categoryMeta.label}
        </span>
        <h2 className="mt-2 text-base font-semibold text-ink sm:text-lg">
          {hobby.name}
        </h2>
        <p className="mt-1 text-sm leading-snug text-ink-secondary">
          {hobby.description}
        </p>
      </div>
    </article>
  );
}

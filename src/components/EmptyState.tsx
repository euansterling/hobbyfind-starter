import Link from 'next/link';
import { Inbox } from 'lucide-react';

interface EmptyStateProps {
  onReset?: () => void;
  href?: string;
}

/**
 * 표시할 취미 카드가 0건일 때 안내 문구와 전체 보기 복구 액션을 제공한다.
 */
export default function EmptyState({ onReset, href = '/' }: EmptyStateProps) {
  const buttonClass =
    'mt-6 inline-flex items-center justify-center rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-ink-inverse transition-colors duration-150 hover:bg-forest/90 active:bg-forest/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-surface px-6 py-14 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-secondary text-ink-secondary">
        <Inbox className="h-6 w-6" aria-hidden="true" />
      </div>
      <p className="mt-4 text-base font-semibold text-ink">
        표시할 취미가 없습니다.
      </p>
      <p className="mt-1 text-sm text-ink-secondary">
        전체 취미 목록으로 돌아가 다양한 활동을 탐색해 보세요.
      </p>

      {onReset ? (
        <button type="button" onClick={onReset} className={buttonClass}>
          전체 취미 보기
        </button>
      ) : (
        <Link href={href} className={buttonClass}>
          전체 취미 보기
        </Link>
      )}
    </div>
  );
}

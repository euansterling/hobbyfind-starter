import { Hobby } from '@/data/hobbies';
import EmptyState from './EmptyState';
import HobbyCard from './HobbyCard';

interface HobbyGridProps {
  hobbies: readonly Hobby[];
  onResetFilter?: () => void;
  resetHref?: string;
  eagerCardCount?: number;
}

/**
 * 취미 카드 목록을 반응형 그리드로 배치하고, 0건일 때 EmptyState를 표시한다.
 */
export default function HobbyGrid({
  hobbies,
  onResetFilter,
  resetHref,
  eagerCardCount = 0,
}: HobbyGridProps) {
  if (hobbies.length === 0) {
    return <EmptyState onReset={onResetFilter} href={resetHref} />;
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4">
      {hobbies.map((hobby, index) => (
        <HobbyCard
          key={hobby.id}
          hobby={hobby}
          loading={index < eagerCardCount ? 'eager' : 'lazy'}
        />
      ))}
    </div>
  );
}

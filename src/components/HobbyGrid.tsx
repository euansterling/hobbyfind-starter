import { Hobby } from '@/data/hobbies';
import EmptyState from './EmptyState';
import HobbyCard from './HobbyCard';

interface HobbyGridProps {
  hobbies: readonly Hobby[];
  onResetFilter?: () => void;
  resetHref?: string;
}

/**
 * 취미 카드 목록을 반응형 그리드로 배치하고, 0건일 때 EmptyState를 표시한다.
 */
export default function HobbyGrid({
  hobbies,
  onResetFilter,
  resetHref,
}: HobbyGridProps) {
  if (hobbies.length === 0) {
    return <EmptyState onReset={onResetFilter} href={resetHref} />;
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4">
      {hobbies.map((hobby, index) => (
        // 첫 번째 카드는 화면 최상단(Above the fold) LCP 요소이므로 우선 로딩 처리
        <HobbyCard key={hobby.id} hobby={hobby} priority={index === 0} />
      ))}
    </div>
  );
}

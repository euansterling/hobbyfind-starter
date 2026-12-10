import { Hobby } from '@/data/hobbies';
import HobbyCard from './HobbyCard';

interface HobbyGridProps {
  hobbies: readonly Hobby[];
}

/**
 * 취미 카드 목록을 반응형 그리드로 배치한다.
 */
export default function HobbyGrid({ hobbies }: HobbyGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4">
      {hobbies.map((hobby) => (
        <HobbyCard key={hobby.id} hobby={hobby} />
      ))}
    </div>
  );
}

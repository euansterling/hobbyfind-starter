import { HOBBIES } from '@/data/hobbies';
import HobbyGrid from '@/components/HobbyGrid';

export default function HomePage() {
  return (
    <div className="mx-auto max-w-content px-4 py-8 sm:px-6 md:py-12 lg:px-10">
      <section aria-label="취미 목록">
        <HobbyGrid hobbies={HOBBIES} />
      </section>
    </div>
  );
}

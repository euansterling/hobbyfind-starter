import { HOBBIES } from '@/data/hobbies';
import HobbyExplorer from '@/components/HobbyExplorer';

export default function HomePage() {
  return (
    <div className="mx-auto max-w-content px-4 py-8 sm:px-6 md:py-12 lg:px-10">
      <HobbyExplorer hobbies={HOBBIES} />
    </div>
  );
}

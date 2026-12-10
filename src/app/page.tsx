import { HOBBIES } from '@/data/hobbies';
import HobbyExplorer from '@/components/HobbyExplorer';
import Hero from '@/components/Hero';

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="mx-auto max-w-content px-4 pb-12 sm:px-6 md:pb-16 lg:px-10">
        <HobbyExplorer hobbies={HOBBIES} />
      </div>
    </>
  );
}

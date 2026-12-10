'use client';

import { useState } from 'react';
import { Hobby } from '@/data/hobbies';
import CategoryFilter, { FilterValue } from './CategoryFilter';
import HobbyGrid from './HobbyGrid';

interface HobbyExplorerProps {
  hobbies: readonly Hobby[];
}

/**
 * 루트 페이지에서 URL과 스크롤을 유지한 채 카테고리 필터 상태로 카드 목록을 갱신한다.
 */
export default function HobbyExplorer({ hobbies }: HobbyExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState<FilterValue>('all');

  const filteredHobbies =
    selectedCategory === 'all'
      ? hobbies
      : hobbies.filter((hobby) => hobby.category === selectedCategory);

  return (
    <section
      id="hobby-explorer"
      aria-label="취미 목록 및 필터"
      className="scroll-mt-24"
    >
      <div className="mb-6 flex flex-col gap-4 md:mb-8 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-ink md:text-[28px]">
            취미 둘러보기
          </h2>
          <p className="mt-1 text-sm text-ink-secondary">
            총 {filteredHobbies.length}개의 취미
          </p>
        </div>

        <CategoryFilter
          current={selectedCategory}
          mode="state"
          onSelect={setSelectedCategory}
        />
      </div>

      <HobbyGrid
        hobbies={filteredHobbies}
        onResetFilter={() => setSelectedCategory('all')}
        eagerCardCount={4}
      />
    </section>
  );
}

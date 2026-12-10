import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CategoryFilter from '@/components/CategoryFilter';
import CategoryHeader from '@/components/CategoryHeader';
import HobbyGrid from '@/components/HobbyGrid';
import {
  CATEGORY_LIST,
  getCategoryMeta,
  getHobbiesByCategory,
  isValidCategorySlug,
} from '@/data/hobbies';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CATEGORY_LIST.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;

  if (!isValidCategorySlug(slug)) {
    return {
      title: '카테고리를 찾을 수 없습니다 | HobbyFind-Starter',
    };
  }

  const category = getCategoryMeta(slug);

  return {
    title: `${category.label} 취미 | HobbyFind-Starter`,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;

  if (!isValidCategorySlug(slug)) {
    notFound();
  }

  const category = getCategoryMeta(slug);
  const hobbies = getHobbiesByCategory(slug);

  return (
    <div className="mx-auto max-w-content px-4 py-8 sm:px-6 md:py-12 lg:px-10">
      <CategoryHeader category={category} />
      <div className="mb-6 md:mb-8">
        <CategoryFilter current={slug} mode="link" />
      </div>
      <section aria-label={`${category.label} 취미 목록`}>
        <HobbyGrid
          hobbies={hobbies}
          resetHref="/"
          eagerCardCount={4}
        />
      </section>
    </div>
  );
}

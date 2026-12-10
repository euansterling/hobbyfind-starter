export type CategorySlug = 'sports' | 'intellectual' | 'artistic';

export interface Hobby {
  id: string;
  name: string;
  category: CategorySlug;
  description: string;
  thumbnail: string;
}

export interface CategoryMeta {
  slug: CategorySlug;
  label: string;
  description: string;
}

export const CATEGORY_LIST: readonly CategoryMeta[] = [
  {
    slug: 'sports',
    label: '운동형',
    description: '신체 활동과 움직임을 중심으로 활력을 얻는 취미',
  },
  {
    slug: 'intellectual',
    label: '지능형',
    description: '사고력과 지적 탐구를 중심으로 깊이를 더하는 취미',
  },
  {
    slug: 'artistic',
    label: '예술형',
    description: '창작과 표현 활동을 중심으로 감성을 채우는 취미',
  },
] as const;

const CATEGORY_MAP: Record<CategorySlug, CategoryMeta> = {
  sports: CATEGORY_LIST[0],
  intellectual: CATEGORY_LIST[1],
  artistic: CATEGORY_LIST[2],
};

export const HOBBIES: readonly Hobby[] = [
  // 운동형 (6)
  {
    id: 'running',
    name: '조깅/러닝',
    category: 'sports',
    description: '가벼운 발걸음으로 체력을 기르고 머리를 맑게 비우는 달리기',
    thumbnail: '/thumbnails/running.jpg',
  },
  {
    id: 'yoga',
    name: '요가',
    category: 'sports',
    description: '호흡과 유연한 움직임으로 몸과 마음의 균형을 잡는 수련',
    thumbnail: '/thumbnails/yoga.jpg',
  },
  {
    id: 'swimming',
    name: '수영',
    category: 'sports',
    description: '물속에서 전신 근육을 고르게 사용하는 유산소 운동',
    thumbnail: '/thumbnails/swimming.jpg',
  },
  {
    id: 'cycling',
    name: '자전거',
    category: 'sports',
    description: '바람을 가르며 도심과 자연 풍경을 달리는 야외 활동',
    thumbnail: '/thumbnails/cycling.jpg',
  },
  {
    id: 'climbing',
    name: '클라이밍',
    category: 'sports',
    description: '홀드를 따라 경로를 풀며 전신 근력과 집중력을 기르는 스포츠',
    thumbnail: '/thumbnails/climbing.jpg',
  },
  {
    id: 'dance',
    name: '댄스',
    category: 'sports',
    description: '리듬에 맞춰 자유롭게 몸을 움직이며 에너지를 발산하는 취미',
    thumbnail: '/thumbnails/dance.jpg',
  },

  // 지능형 (6)
  {
    id: 'reading',
    name: '독서',
    category: 'intellectual',
    description: '다양한 분야의 책을 읽으며 시야와 생각을 넓히는 시간',
    thumbnail: '/thumbnails/reading.jpg',
  },
  {
    id: 'puzzle',
    name: '퍼즐',
    category: 'intellectual',
    description: '조각을 맞추고 단서를 풀어가며 몰입의 즐거움을 느끼는 활동',
    thumbnail: '/thumbnails/puzzle.jpg',
  },
  {
    id: 'chess',
    name: '체스',
    category: 'intellectual',
    description: '수 싸움과 전략적 사고로 승부를 겨루는 클래식 보드게임',
    thumbnail: '/thumbnails/chess.jpg',
  },
  {
    id: 'programming',
    name: '프로그래밍',
    category: 'intellectual',
    description: '코드로 아이디어를 구현하며 논리적 문제 해결력을 키우는 취미',
    thumbnail: '/thumbnails/programming.jpg',
  },
  {
    id: 'foreign-language-learning',
    name: '외국어 학습',
    category: 'intellectual',
    description: '새로운 언어를 익히며 다른 문화와 소통하는 지적 탐구',
    thumbnail: '/thumbnails/foreign_language_learning.jpg',
  },
  {
    id: 'photography',
    name: '사진 촬영',
    category: 'intellectual',
    description: '빛과 구도를 포착해 일상의 순간을 기록으로 남기는 활동',
    thumbnail: '/thumbnails/photography.jpg',
  },

  // 예술형 (6)
  {
    id: 'drawing',
    name: '그림 그리기',
    category: 'artistic',
    description: '선과 색으로 떠오르는 장면을 캔버스에 자유롭게 표현하는 작업',
    thumbnail: '/thumbnails/drawing.jpg',
  },
  {
    id: 'instrument-playing',
    name: '악기 연주',
    category: 'artistic',
    description: '좋아하는 선율을 직접 연주하며 일상에 울림을 더하는 취미',
    thumbnail: '/thumbnails/instrument_playing.jpg',
  },
  {
    id: 'cooking',
    name: '요리',
    category: 'artistic',
    description: '식재료를 조합해 나만의 레시피를 완성하고 나누는 즐거움',
    thumbnail: '/thumbnails/cooking.jpg',
  },
  {
    id: 'calligraphy',
    name: '서예',
    category: 'artistic',
    description: '먹과 붓의 흐름에 집중하며 한 글자씩 정성스레 써 내려가는 예술',
    thumbnail: '/thumbnails/calligraphy.jpg',
  },
  {
    id: 'pottery',
    name: '도자기 만들기',
    category: 'artistic',
    description: '흙을 빚고 구워 손끝의 감각이 담긴 그릇을 완성하는 공예',
    thumbnail: '/thumbnails/pottery.jpg',
  },
  {
    id: 'gardening',
    name: '정원 가꾸기',
    category: 'artistic',
    description: '식물을 돌보고 계절의 변화를 가까이서 마주하는 초록빛 취미',
    thumbnail: '/thumbnails/gardening.jpg',
  },
] as const;

/**
 * URL 파라미터로 전달된 문자열이 허용된 카테고리 슬러그인지 검증한다.
 */
export function isValidCategorySlug(slug: string): slug is CategorySlug {
  return slug === 'sports' || slug === 'intellectual' || slug === 'artistic';
}

/**
 * 카테고리 슬러그에 해당하는 메타 정보를 반환한다.
 */
export function getCategoryMeta(slug: CategorySlug): CategoryMeta {
  return CATEGORY_MAP[slug];
}

/**
 * 특정 카테고리에 속한 취미 목록(6개)을 반환한다.
 */
export function getHobbiesByCategory(slug: CategorySlug): Hobby[] {
  return HOBBIES.filter((hobby) => hobby.category === slug);
}

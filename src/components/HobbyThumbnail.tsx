'use client';

import Image from 'next/image';
import { ImageOff } from 'lucide-react';
import { useState } from 'react';

interface HobbyThumbnailProps {
  src: string;
  alt: string;
  sizes: string;
  loading?: 'eager' | 'lazy';
}

/**
 * 썸네일 로드 실패 시에도 이미지 비율을 유지하며 접근 가능한 폴백을 표시한다.
 */
export default function HobbyThumbnail({
  src,
  alt,
  sizes,
  loading = 'lazy',
}: HobbyThumbnailProps) {
  const [hasFailed, setHasFailed] = useState(false);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-secondary">
      {hasFailed ? (
        <div
          role="img"
          aria-label={`${alt} 이미지를 불러오지 못했습니다`}
          className="flex h-full flex-col items-center justify-center gap-2 text-ink-secondary"
        >
          <ImageOff aria-hidden="true" size={28} strokeWidth={1.5} />
          <span className="text-xs">이미지를 불러오지 못했습니다</span>
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          loading={loading}
          sizes={sizes}
          onError={() => setHasFailed(true)}
          className="object-cover transition-transform duration-300 motion-reduce:transition-none group-hover:scale-105"
        />
      )}
    </div>
  );
}

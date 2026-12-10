'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

/**
 * 루트 페이지 상단에서 서비스의 목적을 소개하고 취미 목록으로 이동하는 Hero 섹션.
 */
export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const scrollToExplorer = () => {
    document
      .getElementById('hobby-explorer')
      ?.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
  };

  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto max-w-content px-4 pb-12 pt-8 sm:px-6 md:pb-16 md:pt-12 lg:px-10"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: 'easeOut' }}
        className="grid items-center gap-10 md:grid-cols-2 md:gap-12"
      >
        <div className="max-w-xl">
          <p className="mb-4 text-sm font-semibold text-forest">
            나만의 취미를 찾아보세요
          </p>
          <h1
            id="hero-title"
            className="text-[36px] font-bold leading-[1.15] tracking-tight text-ink md:text-[56px]"
          >
            일상을 빛낼
            <br />
            취미를 발견하세요
          </h1>
          <p className="mt-5 max-w-lg text-[15px] leading-7 text-ink-secondary md:text-base">
            운동, 사고, 창작의 다양한 취미를 둘러보고 지금 나에게 맞는
            활동을 찾아보세요.
          </p>
          <button
            type="button"
            onClick={scrollToExplorer}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-ink-inverse transition-colors duration-150 hover:bg-forest/90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            취미 탐색하기
            <ArrowDown aria-hidden="true" size={18} strokeWidth={2} />
          </button>
        </div>

        <div
          aria-label="운동형, 지능형, 예술형 취미 이미지"
          className="grid h-[300px] grid-cols-[1fr_0.85fr] grid-rows-2 gap-3 sm:h-[360px] md:h-[420px]"
        >
          <div className="relative row-span-2 overflow-hidden rounded-[24px] bg-surface-secondary shadow-sm">
            <Image
              src="/thumbnails/running.jpg"
              alt="조깅하는 사람"
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 767px) 58vw, 32vw"
              className="object-cover"
            />
            <span className="absolute bottom-3 left-3 rounded-full bg-category-sports-bg px-3 py-1.5 text-xs font-semibold text-category-sports-foreground">
              운동형
            </span>
          </div>

          <div className="relative overflow-hidden rounded-[24px] bg-surface-secondary shadow-sm">
            <Image
              src="/thumbnails/reading.jpg"
              alt="책을 읽는 공간"
              fill
              sizes="(max-width: 767px) 42vw, 24vw"
              className="object-cover"
            />
            <span className="absolute bottom-3 left-3 rounded-full bg-category-intellectual-bg px-3 py-1.5 text-xs font-semibold text-category-intellectual-foreground">
              지능형
            </span>
          </div>

          <div className="relative overflow-hidden rounded-[24px] bg-surface-secondary shadow-sm">
            <Image
              src="/thumbnails/drawing.jpg"
              alt="그림을 그리는 모습"
              fill
              sizes="(max-width: 767px) 42vw, 24vw"
              className="object-cover"
            />
            <span className="absolute bottom-3 left-3 rounded-full bg-category-artistic-bg px-3 py-1.5 text-xs font-semibold text-category-artistic-foreground">
              예술형
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

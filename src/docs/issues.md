# Issue Log

## 2026-12-10 — Next.js Image LCP warning

- **상태:** LCP 이미지 로딩 수정, 로컬 검증, 푸시 및 Vercel 반영 확인 완료.
- **증상:** Next.js 개발 콘솔에서 뷰포트에 따라 `running.jpg` 또는 `swimming.jpg`가 LCP 이미지로 감지되고, 해당 이미지가 lazy 로드된다는 경고가 간헐적으로 나타났다.
- **원인:** Next.js 16은 실제 LCP 후보가 `loading="lazy"`인 경우 경고한다. 이전 수정은 Hero의 큰 러닝 이미지와 카테고리 첫 카드만 eager 처리했지만, Hero의 다른 이미지와 첫 카드 행의 이미지들은 lazy 상태였다. 동일한 러닝 이미지를 Hero와 첫 카드가 함께 사용하므로 경고 이미지가 `running.jpg`로 보일 때도 어느 렌더링이 후보인지 구별할 필요가 있었다.
- **해결:** 큰 Hero 러닝 이미지만 eager 로드하고 `fetchPriority="high"`를 지정한다. 홈 및 카테고리 그리드에서는 최대 열 수(4개)에 해당하는 첫 카드들을 eager 로드하고 나머지는 lazy 로드를 유지한다. Next.js 문서는 뷰포트에 따라 LCP 후보가 달라지는 경우 단일 `preload` 대신 필요한 above-the-fold 이미지에 `loading="eager"`를 사용하도록 안내한다.
- **검증:** 로컬 개발 서버에서 1026×768 뷰포트의 기존 경고를 재현했다. 수정 후 홈과 세 카테고리 경로를 375×812, 1026×768, 1440×900에서 각각 확인했으며 12개 조합 모두 LCP 경고가 없었다. `npm run lint`, `npx tsc --noEmit`, `npm run build`가 통과했다. Production 브라우저에서 홈은 21개 중 5개 eager/16개 lazy, 카테고리는 6개 중 4개 eager/2개 lazy로 확인했고, eager 이미지 모두 로드되며 콘솔 오류·경고가 없었다. PerformanceObserver는 홈의 최종 LCP 후보로 Hero 러닝 이미지, 운동형 페이지의 후보로 수영 이미지를 확인했다.
- **Preload 참고:** 코드에서 `preload` 속성을 직접 추가하지 않았다. Next/React가 eager 이미지에 대해 자동 생성하는 이미지 preload 힌트는 홈 5개, 카테고리 4개였다.
- **배포:** `87cec15`를 푸시한 뒤 Vercel 홈 응답에서 `fetchPriority="high"`를 확인했다. 홈·세 카테고리는 HTTP 200, 잘못된 경로는 404를 반환했다. 배포 후 별도 뷰포트 시각 검수는 아직 하지 않았다.

## 2026-12-10 — Next.js 16 ESLint 설정 점검

- **상태:** Next.js 16 공식 ESLint CLI 및 flat-config 방식으로 마이그레이션 완료.
- **Next.js 16 동작 변경:** Next.js 16부터 `next lint` 명령과 `next.config`의 `eslint` 옵션이 제거됐으며, `next build`도 lint를 실행하지 않는다. ESLint CLI를 직접 실행해야 한다.
- **현재 설정:** `package.json`의 `"lint": "eslint ."`는 Next.js 16에서 권장하는 ESLint CLI 사용 방식이다. `next.config.ts`에는 제거된 `eslint` 옵션이 없고 이미지 설정만 있다.
- **적용한 변경:** `eslint-config-next`를 `15.1.0`에서 `16.5.1`로 맞췄다. `eslint.config.mjs`를 `eslint-config-next/core-web-vitals` 및 `eslint-config-next/typescript` flat-config preset 직접 사용으로 전환하고, `FlatCompat`와 직접 의존하던 `@eslint/eslintrc`를 제거했다. `lint` 스크립트는 현재 방식이 올바르므로 유지했다.
- **검증:** `npm run lint`, `npx tsc --noEmit`, `npm run build` 모두 통과했다. Next.js 16은 `next build`에서 lint를 자동 실행하지 않으므로 lint와 build를 별도로 실행했다.
- **조치 상태:** 설정 및 의존성 마이그레이션 완료.
- **참고 문서:** [Next.js 16 업그레이드 안내](https://nextjs.org/docs/app/guides/upgrading/version-16), [Next.js ESLint 설정](https://nextjs.org/docs/app/api-reference/config/eslint)

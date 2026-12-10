# Task List (Walking Skeleton): HobbyFind-Starter

| 항목      | 내용                                                                                                  |
| --------- | ----------------------------------------------------------------------------------------------------- |
| 서비스명  | HobbyFind-Starter                                                                                     |
| 문서 유형 | Walking Skeleton Implementation & Verification Task List                                              |
| 문서 버전 | v1.0                                                                                                  |
| 작업 방식 | Walking Skeleton (가장 얇은 End-to-End 뼈대를 먼저 완성한 뒤, 작은 기능 단위로 살을 붙이며 반복 검증) |
| 참조 문서 | `prd.md`, `ia.md`, `usecase.md`, `design.md`, `decision.md`, `ai-context.md`, `qa-checklist.md`       |

---

## 1. 문서 간 식별자(ID) 연동 매핑표

각 단계 체크리스트의 대괄호 `(ID)`는 아래 문서들의 정의와 1:1로 연동됩니다.

| 접두어                 | 출처 문서         | 범위 및 의미                                                                                                         |
| ---------------------- | ----------------- | -------------------------------------------------------------------------------------------------------------------- |
| `FR-01` \~ `FR-10`     | `prd.md` 3.2      | 기능 요구사항 (Top Bar, Hero, 루트 그리드·필터, 카드, 카테고리 헤더·그리드·필터)                                     |
| `ST-01` \~ `ST-05`     | `prd.md` 3.3      | 상태 처리 (404, 잘못된 slug, 빈 상태 0건, 이미지 로딩/실패, 런타임 오류)                                             |
| `NFR-01` \~ `NFR-06`   | `prd.md` 3.4      | 비기능 요구사항 (반응형, 인터랙션, 애니메이션, 접근성, 안정성·성능, 한국어/UTF-8)                                    |
| `UC-01` \~ `UC-05`     | `usecase.md` 2\~3 | 주요 유스케이스 시나리오 (루트 탐색, 루트 필터, 카테고리 이동·탐색, 홈 복귀, 오류 경로)                              |
| `AF-01` \~ `AF-02`     | `usecase.md` 4    | 대체 흐름 (동일 필터/메뉴 재클릭, 브라우저 뒤로가기/앞으로가기)                                                      |
| `EC-01` \~ `EC-03`     | `usecase.md` 4    | 엣지 케이스 (유효하지 않은 경로, 이미지 로드 실패, 빈 목록 상태)                                                     |
| `BR-01` \~ `BR-04`     | `usecase.md` 6    | 비즈니스 규칙 (비로그인 전면 허용, 고정 18개, 카테고리별 6개, 초급 범위 제한)                                        |
| `ADR-001` \~ `ADR-005` | `decision.md`     | 아키텍처 결정 기록 (로컬 정적 데이터, 루트 필터 vs 카테고리 페이지 이동 분리, 스코프 제한, 디자인 팔레트, 예외·폴백) |

---

## 2. Walking Skeleton 반복 계획 요약

| 단계        | 반복(Iteration) 목표                           | 처음부터 끝까지 동작하는 결과물 (End-to-End)                                      | 주요 연동 ID                                                             |
| ----------- | ---------------------------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Skeleton 0  | 환경 점검 및 정적 데이터·디자인 토큰 기반      | 실행 가능한 Next.js 골격, 18개 데이터·썸네일, 컬러/타이포 토큰                    | `ADR-001`, `ADR-003`, `ADR-004`, `BR-01`, `BR-02`, `NFR-06`              |
| Skeleton 1  | **핵심 골격 (End-to-End Routing & Card Flow)** | `/` ↔ `/category/[slug]` ↔ `404` 전체 페이지 이동 및 카드 데이터 렌더링 완결      | `FR-01`\~`FR-03`, `FR-05`, `FR-07`\~`FR-09`, `UC-01`, `UC-03`\~`UC-05`   |
| Iteration 2 | **필터링 상호작용 (State vs Link 분리)**       | 루트 제자리 필터(`mode='state'`) 및 카테고리 페이지 이동 필터(`mode='link'`) 완결 | `FR-06`, `FR-10`, `UC-02`, `AF-01`, `AF-02`, `ST-03`, `EC-03`, `ADR-002` |
| Iteration 3 | **Hero 에디토리얼 섹션 및 모션**               | 루트 상단 Hero 레이아웃, 스크롤 CTA 버튼, `framer-motion` fade-in 완결            | `FR-04`, `NFR-03`, `UC-01`                                               |
| Iteration 4 | **예외·폴백, 반응형, 인터랙션 및 접근성**      | 이미지 폴백, `error.tsx`, 375/768/1280px 반응형, hover/active/focus·접근성 마감   | `ST-01`\~`ST-05`, `EC-01`, `EC-02`, `NFR-01`\~`NFR-04`, `ADR-005`        |
| Iteration 5 | **최종 빌드, QA 전수 검증 및 Vercel 배포**     | 콘솔 에러 0건, 프로덕션 빌드 통과, QA 체크리스트 확인 및 Vercel 배포 완료         | `NFR-05`, `BR-04`                                                        |

---

## 3. 단계별 상세 체크리스트

### Skeleton 0: 환경 점검, 정적 데이터 및 디자인 토큰 세팅

가장 얇은 골격을 바로 띄울 수 있도록 데이터 계약과 디자인 토큰을 먼저 준비한다.

- \[x\] **환경 및 버전 확인 (`ADR-001`, `NFR-06`):** Next.js(App Router), React, TypeScript, Tailwind CSS, `framer-motion`, `lucide-react` 설치 및 버전을 확인하고 `UTF-8`·한국어 UI 기준을 맞춘다.
- \[x\] **정적 데이터 모델 및 18개 취미 정의 (`BR-02`, `ADR-001`):** `src/data/hobbies.ts`에 `CategorySlug` (`'sports' | 'intellectual' | 'artistic'`), `Hobby` 인터페이스, 카테고리 메타(라벨·소개 문구), 운동형(6)·지능형(6)·예술형(6) 고정 18개 취미와 한 줄 설명(`description`), 조회 헬퍼 함수를 작성한다.
- \[x\] **로컬 썸네일 에셋 매핑 확인 (`BR-02`):** `prd.md` 3.5.2 경로(`/thumbnails/running.jpg` 등 18개 파일)와 `public/thumbnails/` 실제 파일명이 100% 일치하는지 확인한다.
- \[x\] **디자인 토큰 및 레이아웃 기반 설정 (`ADR-004`):** `globals.css` 및 `tailwind.config.ts`에 등록된 브랜드·카테고리 컬러 토큰을 유지한 채 `Pretendard` 폰트, `lang="ko"` 한국어 설정, 최대 폭 `1280px` 규칙을 적용하고 `providers.tsx`의 `ThemeProvider` 다크모드 자동 전환이 `#F7F5EF` 배경을 덮어쓰지 않도록 정리한다.
- \[x\] **Skeleton 0 검증:** `npm run dev` 실행 시 컴파일 에러가 없고 `hobbies.ts`에서 18개 항목과 3개 카테고리 메타가 정상 import 되는지 확인한다.

---

### Skeleton 1: 핵심 골격 완성 (End-to-End Routing & Card Rendering)

가장 먼저 **홈(`/`) → 카테고리 전용 페이지(`/category/[slug]`) → 홈 복귀 및 404**까지 처음부터 끝까지 끊김 없이 작동하는 뼈대를 세운다.

- \[x\] **공통 Top Bar 구현 (`FR-01`, `FR-02`, `FR-03`, `UC-04`, `BR-01`):** `src/components/Header.tsx` (`Client`, `usePathname`)를 구현하여 좌측 `HobbyFind-Starter` 로고(`/` 이동), 우측 `운동형`·`지능형`·`예술형` 메뉴를 높이 `72~80px`로 배치하고 현재 경로에 맞는 `active` 상태를 표시한다 (Footer 미포함).
- \[x\] **루트 레이아웃 연결 (`FR-01`, `NFR-06`):** `src/app/layout.tsx` (`Server`)에 `Header`와 기본 배경 `#F7F5EF`, 한국어 메타데이터를 설정한다.
- \[x\] **취미 카드 및 그리드 기본 구현 (`FR-05`, `FR-07`, `FR-09`):** `src/components/HobbyCard.tsx`와 `src/components/HobbyGrid.tsx`를 구현하여 4:3 `next/image`(`object-cover`, `sizes` 지정), 카테고리 배지, 취미명, 한 줄 설명을 카드 형태로 렌더링한다 (상세 페이지 이동·북마크 미구현).
- \[x\] **루트 페이지 골격 (`FR-05`, `UC-01`):** `src/app/page.tsx` (`Server`)에서 18개 전체 취미 카드를 `HobbyGrid`로 렌더링한다.
- \[x\] **카테고리별 전용 페이지 골격 (`FR-03`, `FR-08`, `FR-09`, `UC-03`, `BR-03`):** `src/app/category/[slug]/page.tsx` (`Server`)에 `generateStaticParams`(3개 slug), `generateMetadata`, `await params`(Next.js 15+ 대응), 유효하지 않은 slug에 대한 `notFound()` 호출을 구현하고 `CategoryHeader`(카테고리명, 소개 문구, 홈으로 돌아가는 링크)와 해당 카테고리 6개 카드 그리드를 연결한다.
- \[x\] **404 기본 경로 연결 (`ST-01`, `ST-02`, `UC-05`, `EC-01`):** `src/app/not-found.tsx`를 구현해 잘못된 URL 및 존재하지 않는 slug 접근 시 안내 문구와 홈(`/`) 이동 링크를 제공한다.
- \[x\] **Skeleton 1 End-to-End 검증:** 브라우저에서 `/` (18개) → Top Bar `운동형`/`지능형`/`예술형` 클릭(각 6개 + 홈 링크) → 로고/홈 링크 클릭(`/`) → `/category/unknown` 및 `/unknown` (404)까지 전체 흐름이 끊김 없이 작동하는지 확인한다.

---

### Iteration 2: 대분류 필터링 상호작용 추가 (State vs Link 분리)

작동하는 뼈대 위에 루트 페이지의 제자리 필터링(`state`)과 카테고리 페이지의 이동형 필터(`link`)를 덧붙인다.

- \[x\] **공통 필터 컴포넌트 구현 (`FR-06`, `FR-10`, `ADR-002`):** `src/components/CategoryFilter.tsx` (`Client`)를 구현하여 `전체`, `운동형`, `지능형`, `예술형` 4개 Pill 칩을 렌더링하고 `mode='state'`(버튼 동작)와 `mode='link'`(라우트 이동)를 명확히 분리한다.
- \[x\] **루트 제자리 필터링 연결 (`FR-06`, `UC-02`, `AF-01`, `ADR-002`):** `src/components/HobbyExplorer.tsx` (`Client`)에 `selectedCategory` 상태(`'all' | CategorySlug`, 초기값 `'all'`)를 두고, 칩 선택 시 URL(`/`)·Top Bar·스크롤 위치를 유지한 채 카드 목록만 즉시 갱신되도록 `app/page.tsx`와 연결한다.
- \[x\] **카테고리 페이지 이동형 필터 연결 (`FR-10`, `UC-03`, `UC-04`, `AF-02`, `ADR-002`):** `app/category/[slug]/page.tsx`에 `CategoryFilter` (`mode='link'`)를 배치하여 현재 카테고리는 `active` 표시, 다른 카테고리 칩은 해당 전용 페이지 이동, `전체` 칩은 `/`로 이동하도록 연결한다.
- \[x\] **빈 상태(Empty State) 방어 UI (`ST-03`, `EC-03`, `ADR-005`):** `src/components/EmptyState.tsx`를 구현하고 `HobbyGrid`에서 항목이 0건일 때 안내 문구와 `전체 보기` 복구 액션을 표시하도록 연결한다.
- \[x\] **Iteration 2 검증 (`UC-02`, `UC-03`, `AF-01`, `AF-02`):** 루트에서 필터 전환 시 URL(`/`)과 스크롤이 유지되는지, 카테고리 페이지에서 필터 칩 클릭 시 해당 URL로 이동하고 브라우저 뒤로가기(`AF-02`)가 정상 복원되는지 확인한다.

---

### Iteration 3: Hero 에디토리얼 섹션 및 모션 추가

루트 페이지 상단에 서비스 소개 Hero 섹션과 탐색 스크롤 동선, 경량 Fade-in 모션을 완성한다.

- \[x\] **Hero 섹션 UI 및 레이아웃 구현 (`FR-04`, `UC-01`):** `src/components/Hero.tsx` (`Client`)를 구현하여 서비스 소개 타이틀, 보조 문구, `취미 탐색하기` 버튼, 편집형 시각 영역을 Desktop 2단 / Mobile 1단 구성으로 배치한다.
- \[x\] **Framer Motion Fade-in 및 스크롤 이동 (`FR-04`, `NFR-03`):** Hero 진입 시 `400~600ms` Fade-in 효과를 적용(`prefers-reduced-motion` 존중)하고, `취미 탐색하기` 버튼 클릭 시 `HobbyExplorer` 영역으로 부드럽게 스크롤되도록 연결한다.
- \[x\] **Iteration 3 검증 (`FR-04`, `FR-06`, `NFR-03`):** 루트 진입 시 Hero 애니메이션이 자연스럽게 실행되고, `취미 탐색하기` 버튼으로 목록 스크롤 후 필터 칩을 눌러도 Hero와 URL(`/`)이 그대로 유지되는지 확인한다.

---

### Iteration 4: 예외·이미지 폴백, 반응형, 인터랙션 및 접근성 마감

모든 해상도와 예외 케이스, 시각 피드백, 접근성 기준을 점검하여 완성도를 높인다.

- \[x\] **이미지 폴백 및 런타임 오류 처리 (`ST-04`, `ST-05`, `EC-02`, `ADR-005`):** `HobbyCard`에서 이미지 로딩 중 또는 `onError` 발생 시 4:3 비율 컨테이너와 대체 배경색이 유지되도록 보완하고, `src/app/error.tsx` (`Client`)에 런타임 오류 안내·다시 시도·홈 이동 링크를 구현한다.
- \[x\] **반응형 브레이크포인트 점검 (`NFR-01`):** `375px`(Mobile 1열, 좌우 여백 `16~20px`), `768px`(Tablet `sm`/`md` 2열, 좌우 여백 `24~32px`), `1024px`(`lg` 3열), `1280px` 이상(`xl` 4열, 최대 폭 `1280px`, 좌우 여백 `40~48px`)에서 가로 스크롤이나 텍스트 겹침이 없는지 확인한다.
- \[x\] **인터랙션 피드백 및 카드 비클릭 원칙 (`FR-07`, `NFR-02`):** 버튼·링크·필터 칩에 `hover`/`active`/`focus-visible` 전환(`150~200ms`)을 적용하고, 카드 hover 시 이미지 약한 확대(`scale-105`)와 약한 그림자(`200~300ms`)를 적용하되 클릭 링크처럼 오인되지 않게 정리한다.
- \[x\] **접근성 및 스코프 최종 점검 (`NFR-04`, `BR-04`, `ADR-003`):** 모든 이미지 `alt` 텍스트, 텍스트·배경 명도 대비, 키보드 탐색 포커스 링을 확인하고 로그인·북마크·상세페이지·검색·정렬·푸터 등 제외 기능이 없는지 확인한다.
- \[x\] **Iteration 4 검증 (`ST-01`\~`ST-05`, `NFR-01`\~`NFR-04`):** 이미지 로드 실패 시 카드 레이아웃 폴백(`ST-04`)을 확인하고, 런타임 오류 화면(`ST-05`)·재시도·홈 이동을 실제로 재현해 검증했으며 375/768/1024/1280px 뷰포트를 확인한다.

---

### Iteration 5: 최종 빌드, QA 전수 검증 및 Vercel 배포

프로덕션 빌드와 QA 체크리스트 기준으로 최종 검증 후 배포한다.

- \[x\] **콘솔 및 프로덕션 빌드 검증 (`NFR-05`):** 브라우저 콘솔 에러·경고 0건을 확인하고 `npm run lint` 및 `npm run build`를 오류 없이 통과시킨다.
- \[x\] **이미지 최적화 점검 (`NFR-05`):** 모든 `next/image`에 뷰포트 그리드 열 수에 맞는 `sizes` 속성이 지정되어 있는지 확인한다.
- \[ \] **QA 체크리스트 전수 점검 (`qa-checklist.md`):** `src/docs/.ai/qa-checklist.md`의 1\~8장 항목을 하나씩 실행하며 모두 체크한다. 미사용 패키지·코드 점검과 최신 변경사항의 푸시가 남아 있다.
- \[ \] **README 프로젝트 안내 갱신:** 기본 템플릿 안내를 프로젝트 소개·주요 기능·로컬 실행 방법·기술 스택으로 교체하고, 배포된 라이브 데모 URL을 추가한다.
- \[ \] **GitHub Push 및 Vercel 배포 (`NFR-05`):** 최신 코드와 `src/docs/` 문서를 GitHub에 Push하고 Vercel에 배포한 뒤, 실제 배포 URL에서 `/`, `/category/sports`, `/category/intellectual`, `/category/artistic`, 404, 이미지 로딩 및 반응형 동작을 최종 확인한다. LCP 이미지 로딩 수정은 로컬에서 검증 후 재배포해야 한다.

# AI Context: HobbyFind-Starter

| 항목 | 내용 |
| --- | --- |
| 용도 | Cursor 작업 시 전체 문서를 매번 입력하지 않고 참조하는 토큰 절약형 단일 진입 요약본 |
| 기준 우선순위 | 문서 간 충돌 시 `prd.md`를 최우선 기준으로 삼고, 결정 이력은 `decision.md`를 따른다 |
| 작업 원칙 | 명세 외 기능·라이브러리 임의 추가 금지. 세부 구현이 필요할 때만 아래 문서 인덱스의 해당 섹션을 열어 확인한다 |

---

## 1. 상세 문서 인덱스 (필요 시 해당 섹션만 조회)

| 문서 | 경로 | 조회 시점 (토큰 절약용 섹션 가이드) |
| --- | --- | --- |
| PRD | `docs/prd.md` | 요구사항 ID(`FR-01~10`, `ST-01~05`, `NFR-01~06`) 원문(3장), 제외 기능 확인(6장) |
| IA | `docs/ia.md` | 내비게이션 이동 표(3장), 컴포넌트 트리·props·파일 경로(8장), Next.js 규칙(10장), 루트 필터 상태 규칙(11장) |
| Use Case | `docs/usecase.md` | 시나리오별 이벤트 흐름(`UC-01~05`, 3장), 대안·엣지 케이스(`AF-01~02`, `EC-01~03`, 4장), 예외 처리(7장) |
| Design | `docs/design.md` | 컬러·타이포·간격·그림자 토큰(2\~4장), 페이지·컴포넌트별 스타일(5\~6장), 브레이크포인트(8장), 모션(9장) |
| Decision | `docs/decision.md` | 아키텍처·UX·디자인 의사결정 근거(`ADR-001~005`) |
| Task List | `docs/task-list.md` | Walking Skeleton 기반 단계별 구현 순서 및 완료 체크리스트 |
| QA Checklist | `docs/qa-checklist.md` | 구현 완료 후 최종 검수 기준 |

---

## 2. 서비스 개요 및 범위

| 구분 | 내용 |
| --- | --- |
| 서비스명 / 성격 | HobbyFind-Starter — 비로그인 일반 사용자를 위한 취미 탐색 웹서비스 (한국어 UI, UTF-8) |
| 기술 스택 | Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion, Lucide React, npm (`@easynext/cli` 또는 `create-next-app`), Vercel 배포 |
| 페이지 / 경로 | 루트 `/`, 카테고리별 `/category/sports`, `/category/intellectual`, `/category/artistic`, 404(`not-found.tsx`), 런타임 오류(`error.tsx`) |
| 데이터 소스 | `src/data/hobbies.ts` 정적 로컬 데이터 및 `public/thumbnails/` 로컬 이미지 에셋 |
| 제외 사항 | 회원가입·로그인, 프로필, 북마크·즐겨찾기, DB, 외부 API, 관리자 페이지, 취미 추가·삭제, 상세 페이지, 검색·정렬, 푸터, 과도한 모션(Marquee·무한반복·과도한 Parallax 등) |

---

## 3. 데이터 명세 (고정 18개 취미)

```ts
type CategorySlug = 'sports' | 'intellectual' | 'artistic'

interface Hobby {
  id: string
  name: string
  category: CategorySlug
  description: string   // 카드용 한 줄 설명 (구현 단계 작성)
  thumbnail: string     // /thumbnails/xxx.jpg
}
```

| slug | 라벨 | 카테고리 소개 문구(예시) | 고정 취미 (각 6개, 총 18개 — 추가·변경 금지) |
| --- | --- | --- | --- |
| `sports` | 운동형 | 신체 활동과 움직임을 중심으로 하는 취미 | 조깅/러닝, 요가, 수영, 자전거, 클라이밍, 댄스 |
| `intellectual` | 지능형 | 사고력과 지적 탐구를 중심으로 하는 취미 | 독서, 퍼즐, 체스, 프로그래밍, 외국어 학습, 사진 촬영 |
| `artistic` | 예술형 | 창작과 표현 활동을 중심으로 하는 취미 | 그림 그리기, 악기 연주, 요리, 서예, 도자기 만들기, 정원 가꾸기 |

### 3.1 썸네일 매핑 (`public/thumbnails/`)

| 카테고리 | 취미 | thumbnail |
| --- | --- | --- |
| 운동형 | 조깅/러닝 | `/thumbnails/running.jpg` |
| 운동형 | 요가 | `/thumbnails/yoga.jpg` |
| 운동형 | 수영 | `/thumbnails/swimming.jpg` |
| 운동형 | 자전거 | `/thumbnails/cycling.jpg` |
| 운동형 | 클라이밍 | `/thumbnails/climbing.jpg` |
| 운동형 | 댄스 | `/thumbnails/dance.jpg` |
| 지능형 | 독서 | `/thumbnails/reading.jpg` |
| 지능형 | 퍼즐 | `/thumbnails/puzzle.jpg` |
| 지능형 | 체스 | `/thumbnails/chess.jpg` |
| 지능형 | 프로그래밍 | `/thumbnails/programming.jpg` |
| 지능형 | 외국어 학습 | `/thumbnails/foreign_language_learning.jpg` |
| 지능형 | 사진 촬영 | `/thumbnails/photography.jpg` |
| 예술형 | 그림 그리기 | `/thumbnails/drawing.jpg` |
| 예술형 | 악기 연주 | `/thumbnails/instrument_playing.jpg` |
| 예술형 | 요리 | `/thumbnails/cooking.jpg` |
| 예술형 | 서예 | `/thumbnails/calligraphy.jpg` |
| 예술형 | 도자기 만들기 | `/thumbnails/pottery.jpg` |
| 예술형 | 정원 가꾸기 | `/thumbnails/gardening.jpg` |

---

## 4. 페이지 구성, 라우팅 및 상호작용 규칙

| 영역 / 화면 | 구성 요소 | 동작 및 규칙 |
| --- | --- | --- |
| Top Bar (공통) | 로고, `운동형`·`지능형`·`예술형` 메뉴 | 로고 클릭 시 `/` 이동. 카테고리 메뉴 클릭 시 전용 페이지 이동 및 현재 경로 기준 `active` 표시. 높이 72\~80px, 로고 좌측·메뉴 우측 |
| 루트 페이지 (`/`) | Top Bar, Hero, 필터 칩(`전체`, `운동형`, `지능형`, `예술형`), 취미 카드 그리드 | Hero: 제목·보조 문구·`취미 탐색하기` 버튼(목록 영역 스크롤) 및 Framer Motion fade-in. 필터 칩(`mode='state'`) 클릭 시 URL(`/`)·Top Bar·Hero·스크롤 유지한 채 `useState`(`'all' \| CategorySlug`, 기본 `'all'`)로 카드 목록만 갱신 |
| 카테고리 페이지 (`/category/[slug]`) | Top Bar, 카테고리 헤더(카테고리명, 소개 문구, 홈으로 돌아가는 링크), 필터 칩(`전체`, `운동형`, `지능형`, `예술형`), 해당 카테고리 취미 카드 그리드 | 허용 외 slug 시 `notFound()` 호출. 필터 칩(`mode='link'`)은 현재 카테고리 `active`, 다른 칩은 해당 카테고리 페이지 이동, `전체`는 `/` 이동. 해당 카테고리 소속 6개 카드만 표시 |
| 취미 카드 | 썸네일(4:3, `object-cover`), 카테고리 배지, 취미명, 한 줄 설명 | 상세 페이지·북마크 미제공. 클릭 이동 동작 없으며 클릭 가능한 컨트롤처럼 오인되지 않도록 표현 |
| 흐름 구분 | 루트 필터(`state`: 제자리 상태 갱신) vs Top Bar·카테고리 필터(`link`: 라우트 이동) | 루트 필터와 페이지 이동을 혼용하지 않음. 루트 필터는 뒤로가기/새로고침/공유 URL을 지원하지 않는 상태 기반이며 타 페이지 이동 후 복귀 시 `'all'`로 초기화 |

---

## 5. 상태 처리, 예외 및 안정성·접근성

| 코드 | 상황 | 처리 방식 |
| --- | --- | --- |
| ST-01 / EC-01 | 잘못된 경로 접근 | 404 안내 화면(`not-found.tsx`) 및 홈(`/`) 복귀 링크 제공 |
| ST-02 / EC-01 | 존재하지 않는 카테고리 slug | `notFound()` 호출 후 404 안내 화면 및 홈 링크 표시 |
| ST-03 / EC-03 | 표시할 카드 0건 (방어용) | 빈 상태 안내 문구 및 전체 보기 복구 액션 제공 |
| ST-04 / EC-02 | 이미지 로딩 중 또는 실패 | 고정 비율 컨테이너와 대체 배경색/폴백으로 카드 크기 및 레이아웃 유지 |
| ST-05 | 런타임 오류 | 오류 안내 화면(`error.tsx`), 다시 시도, 홈 이동 링크 제공 |
| AF-01 / AF-02 | 동일 필터·메뉴 재클릭 / 뒤로가기 | 재클릭 시 현재 상태 유지, 브라우저 뒤로가기 시 이전 라우트 정상 복원 |

| 구분 | 기준 및 원칙 |
| --- | --- |
| 로딩·데이터 | 정적 데이터(`src/data/hobbies.ts`)만 사용하므로 별도 로딩 스피너 미구현 |
| 보안·개인정보 | 개인정보 수집 및 외부 입력 저장 없음, 동적 `slug`는 화이트리스트(`sports`, `intellectual`, `artistic`) 검증 |
| 반응형 기준 | 375 / 768 / 1280px 기준 확인. 카드 그리드: 모바일 1열, sm 2열, md 2열, lg 3열, xl 4열, 최대 폭 1280px |
| 접근성·성능 | `next/image` `sizes` 지정, 의미 있는 `alt`, 명도 대비·키보드 `focus` 표시, `prefers-reduced-motion` 존중, 콘솔 에러 0건 및 `npm run build` 통과 |

---

## 6. 아키텍처 및 컴포넌트 구조

| 대상 | 규칙 |
| --- | --- |
| 경로 규칙 | `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/category/[slug]/page.tsx`, `src/app/not-found.tsx`, `src/app/error.tsx`, `src/components/`, `src/data/hobbies.ts`, `public/thumbnails/` |
| Server / Client 분리 | Server Component 기본. Client는 `Header`(`usePathname`), `Hero`(`framer-motion`), `HobbyExplorer`(`selectedCategory` 상태), `CategoryFilter`, `error.tsx`로 최소화 |
| 컴포넌트 계약 | `Header`, `Hero(onExplore?)`, `HobbyExplorer(hobbies)`, `CategoryFilter(current, mode: 'state' \| 'link', onSelect?)`, `CategoryHeader(category)`, `HobbyGrid(hobbies)`, `HobbyCard(hobby)`, `EmptyState(onReset? / href)` |
| 라우팅·메타 | 카테고리 페이지는 `generateStaticParams`(3개 slug)와 `generateMetadata` 활용. Next.js 15 이상일 경우 `params`는 `await params`로 처리 |
| 핵심 ADR 요약 | ADR-001(TRD 생략 및 정적 로컬 데이터), ADR-002(루트 필터 상태 갱신 vs 카테고리 페이지 라우트 이동 분리), ADR-003(초급 범위 준수 및 부가 기능 제외), ADR-004(디자인 방향 및 팔레트 정합화), ADR-005(예외·빈 상태·이미지 폴백 보장) |

---

## 7. 디자인 토큰 및 모션 기준

| 역할 | HEX | 역할 | HEX |
| --- | --- | --- | --- |
| Primary | `#294B3E` | Primary Light | `#AFC3B0` |
| Accent | `#E78368` | Accent Light | `#F5D8CC` |
| Background | `#F7F5EF` | Surface | `#FFFFFF` |
| Surface Secondary | `#F0EEE6` | Border | `#E5E2D9` |
| Text Primary | `#26352F` | Text Secondary | `#68736C` |
| Text Muted | `#929991` | Text Inverse | `#FFFFFF` |

| 카테고리 | 메인 | 배경 | 사용 규칙 |
| --- | --- | --- | --- |
| 운동형 | `#D97757` | `#F9E9E2` | 라벨, 필터 선택 상태, 작은 강조에만 사용 (카드 전체 배경 미사용) |
| 지능형 | `#718BA5` | `#E9EFF4` | 라벨, 필터 선택 상태, 작은 강조에만 사용 (카드 전체 배경 미사용) |
| 예술형 | `#A17C9A` | `#F2EAF1` | 라벨, 필터 선택 상태, 작은 강조에만 사용 (카드 전체 배경 미사용) |

| 항목 | 기준 |
| --- | --- |
| 폰트 | Pretendard, 대체 Arial, sans-serif |
| 글자 크기 (Desktop / Mobile) | Hero 56/36px, 페이지 제목 40/30px, 섹션 제목 28/24px, 카드 제목 18/16px, 본문 16/15px, 캡션 13/12px, 네비게이션 14px |
| 레이아웃·간격 | 최대 너비 1280px, 좌우 여백(Desktop 40\~48px, Tablet 24\~32px, Mobile 16\~20px), 섹션 간격 64\~96px, 카드 간격 20\~24px |
| 카드·버튼 형태 | 카드 이미지 4:3 `object-cover`, 모서리 16\~20px, 흰 배경 / 필터 칩·버튼 pill(9999px) 또는 12px 모서리 |

| 대상 | 애니메이션 효과 | 지속 시간 |
| --- | --- | --- |
| Hero | framer-motion fade-in | 400\~600ms |
| Hobby Card hover | 이미지 약한 확대(scale 1.05)와 약한 그림자 | 200\~300ms |
| Button, Filter | hover / active 색 전환 | 150\~200ms |
| 공통 인터랙션 | 모든 클릭 요소에 hover, active, focus 표시. `prefers-reduced-motion` 존중. 페이지 전환 효과 미구현 | \- |

---

## 8. Cursor 작업 규칙

| 번호 | 규칙 |
| --- | --- |
| 1 | 작업 전 프로젝트 디렉터리, 설치된 패키지, Next.js/Tailwind 버전을 먼저 확인한다 |
| 2 | 문서에 없는 기능이나 패키지를 추가하지 않으며, 새 패키지 설치 전 반드시 확인한다 |
| 3 | Walking Skeleton 순서(`docs/task-list.md`)대로 작게 나누어 구현하고, 다중 파일 수정 시 대상 파일을 먼저 안내한다 |
| 4 | 기존 설정·컴포넌트·코드 스타일을 우선 따르고 무관한 파일은 건드리지 않는다 |
| 5 | 작업 후 변경 파일, 구현 내용, 남은 이슈를 간결히 보고한다 |
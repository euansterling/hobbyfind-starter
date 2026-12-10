# IA (Information Architecture)

| 항목 | 내용 |
| --- | --- |
| 서비스명 | HobbyFind-Starter |
| 문서 유형 | Information Architecture |
| 문서 버전 | v1.0 |
| 서비스 유형 | 웹서비스 |
| 주요 콘텐츠 | 3개 카테고리, 18개 고정 취미 |
| 페이지 수 | 총 4개 |
| 이용 조건 | 비로그인 사용자 이용 가능 |

---

## 1. 사이트맵 (Site Map)

```text
HobbyFind-Starter
├── 루트 페이지 (/)
│   ├── Top Bar (로고, 카테고리 네비게이션)
│   ├── Hero 섹션 (서비스 소개, 탐색 이동 CTA, Fade-in 애니메이션)
│   ├── 탐색 및 필터 영역 (전체 / 운동형 / 지능형 / 예술형 필터 상태 전환)
│   └── 취미 카드 그리드 (18개 취미 목록 표시 및 필터 상태에 따른 즉시 갱신)
├── 카테고리별 전용 페이지
│   ├── 운동형 페이지 (/category/sports)
│   ├── 지능형 페이지 (/category/intellectual)
│   └── 예술형 페이지 (/category/artistic)
└── (그 외 모든 경로) 404 페이지
```

---

## 2. 사용자 흐름 (User Flow)

| 흐름 | 설명 |
| --- | --- |
| 비로그인 루트 진입 및 전체 탐색 | 사용자가 `/`에 접속 → Top Bar 및 Hero 섹션 확인 → 18개 취미 카드 그리드 열람. |
| 루트 내 필터 탐색 | `/` 화면 내 대분류 필터(`전체`, `운동형`, `지능형`, `예술형`) 클릭 → URL(`/`) 및 Hero 영역은 그대로 유지된 채 카드 목록만 선택된 필터 상태로 즉시 갱신. |
| Top Bar 카테고리 페이지 이동 | Top Bar에서 `운동형`, `지능형`, `예술형` 클릭 → 해당 카테고리 전용 URL로 라우팅 이동 → 상단 카테고리 헤더·소개 문구와 해당 6개 취미 카드 출력. |
| 카테고리 페이지 내 이동 | `/category/{slug}`에서 필터 칩으로 다른 카테고리 페이지로 이동하거나, `전체` 칩·홈으로 링크·로고로 `/`에 복귀. |
| 복귀 및 예외 처리 | Top Bar 로고 클릭 시 `/`로 복귀하며, 잘못된 경로 접근 시 안내 화면 및 `/` 복귀 링크 제공. |

---

## 3. 내비게이션 구조 (페이지 간 이동 흐름)

| 출발 위치 | 트리거 요소 | 도착 위치 | URL / 상태 변화 |
| :--- | :--- | :--- | :--- |
| 모든 페이지 | Top Bar 로고 | 루트 페이지 | `/`로 이동, 활성 카테고리 상태 초기화 |
| 모든 페이지 | Top Bar `운동형` 메뉴 | 운동형 전용 페이지 | `/category/sports`로 이동, `운동형` 메뉴 활성(`active`) |
| 모든 페이지 | Top Bar `지능형` 메뉴 | 지능형 전용 페이지 | `/category/intellectual`로 이동, `지능형` 메뉴 활성(`active`) |
| 모든 페이지 | Top Bar `예술형` 메뉴 | 예술형 전용 페이지 | `/category/artistic`로 이동, `예술형` 메뉴 활성(`active`) |
| 루트 페이지 | Hero CTA 버튼 | 루트 탐색 영역 | `/` 유지, 카드 그리드/탐색 섹션으로 스크롤 이동 |
| 루트 페이지 | 루트 내 필터 버튼(`전체` 등) | 루트 카드 목록 | `/` 및 Hero 유지, 필터 상태(`selectedCategory`)만 갱신 |
| 카테고리 페이지 | 필터 칩(다른 카테고리) | 해당 카테고리 전용 페이지 | 해당 카테고리 URL로 이동 |
| 카테고리 페이지 | 필터 칩(`전체`), 홈으로 링크 | 루트 페이지 | `/`로 이동 |
| 예외/미존재 경로 | 잘못된 URL 접근 / 홈 이동 버튼 | 안내 화면 → 루트 페이지 | 404/안내 화면 표시 후 `/`로 이동 |

---

## 4. 페이지 계층 구조 (Page Hierarchy)

| 단계 | 설명 |
| --- | --- |
| 1단계 (최상위 진입점) | 루트 페이지(`/`) — 전체 취미(18개) 조망 및 루트 내 필터링 탐색의 기준점 |
| 2단계 (주제별 전용 화면) | 카테고리별 전용 페이지(`/category/sports`, `/category/intellectual`, `/category/artistic`) — 1단계의 대분류 중 특정 1개 영역(각 6개 취미)에 집중하는 전용 뷰 |

---

## 5. 페이지별 콘텐츠 구성 (Content Organization)

| 페이지 | 영역 | 핵심 UI / 콘텐츠 요소 |
| :--- | :--- | :--- |
| 루트 페이지 (`/`) | Top Bar | 서비스 로고, 카테고리 메뉴(`운동형`, `지능형`, `예술형`) |
|  | Hero 섹션 | 서비스 소개 타이틀/설명, 탐색 유도 CTA, 진입 시 Fade-in 효과 |
|  | 필터 바 | `전체`, `운동형`, `지능형`, `예술형` 필터 버튼(선택 상태 표시) |
|  | 취미 카드 그리드 | 운동형(6)·지능형(6)·예술형(6) 총 18개 취미 카드(썸네일, 취미명, 카테고리, 한 줄 소개) |
| 카테고리별 페이지 (`/category/[slug]`) | Top Bar | 서비스 로고, 카테고리 메뉴(현재 페이지 메뉴 활성 표시) |
|  | 카테고리 헤더 | 선택된 카테고리명, 해당 카테고리 특징 소개 문구, 홈으로 돌아가는 링크 |
|  | 필터 바 | `전체`, `운동형`, `지능형`, `예술형` 칩(현재 카테고리 active, 다른 칩은 페이지 이동) |
|  | 취미 카드 그리드 | 선택된 카테고리에 속한 취미 6개 카드만 표시 |

---

## 6. 상호작용 패턴 (Interaction Patterns)

시각적 스타일 및 애니메이션 세부 수치는 `design.md`를 따른다.

| 구분 | 내용 |
| --- | --- |
| 루트 페이지 필터 동작 | 루트 페이지(`/`)에서는 Hero 영역과 URL(`/`)을 고정 유지한 채, 필터 상태에 따라 하단 취미 카드 목록만 즉시 갱신합니다. |
| Top Bar 카테고리 이동 동작 | Top Bar에서 카테고리 메뉴를 클릭하면 해당 카테고리 전용 페이지로 라우팅 이동하며, URL 변경과 함께 카테고리별 상단 헤더·소개 문구 및 해당 6개 취미 목록이 표시됩니다. |
| 카테고리 페이지 필터 동작 | 카테고리 페이지의 필터 칩은 현재 카테고리를 active로 표시하며, 다른 칩을 선택하면 해당 카테고리 페이지로, `전체`를 선택하면 루트 페이지(`/`)로 이동합니다. |
| 시각적 피드백 | 버튼, 필터 탭, 내비게이션 링크, 카드 요소에 `hover` 및 `active` 상태 피드백을 제공합니다. |
| 빈 상태·오류 처리 | 표시할 항목이 없거나 잘못된 경로로 진입한 경우 안내 메시지와 루트 페이지(`/`) 복귀 버튼을 제공합니다. |

---

## 7. URL 구조 (URL Structure)

| 경로 | 대상 화면 | 비고 |
| :--- | :--- | :--- |
| `/` | 루트 페이지 | Hero 고정, 루트 내 필터 상태에 따라 목록 갱신 |
| `/category/sports` | 운동형 전용 페이지 | `운동형` 6개 취미 표시 |
| `/category/intellectual` | 지능형 전용 페이지 | `지능형` 6개 취미 표시 |
| `/category/artistic` | 예술형 전용 페이지 | `예술형` 6개 취미 표시 |
| 그 외 경로 | Not Found / 안내 페이지 | 안내 문구 및 `/` 이동 링크 제공 |

---

## 8. 컴포넌트 계층 구조 (Component Hierarchy)

### 8.1 트리

```
app/layout.tsx  (Server)
├─ Header  (Client: usePathname)
│   ├─ Logo (Link → /)
│   └─ CategoryNav → CategoryNavItem ×3
└─ {페이지}
    ├─ app/page.tsx  (Server)
    │   ├─ Hero  (Client: framer-motion)
    │   └─ HobbyExplorer  (Client: selectedCategory 상태)
    │       ├─ CategoryFilter  (mode='state')
    │       └─ HobbyGrid
    │           ├─ HobbyCard ×N
    │           └─ EmptyState  (카드 0개일 때)
    ├─ app/category/[slug]/page.tsx  (Server)
    │   ├─ CategoryHeader
    │   ├─ CategoryFilter  (mode='link')
    │   └─ HobbyGrid → HobbyCard ×6
    ├─ app/not-found.tsx
    └─ app/error.tsx  (Client 필수)
```

### 8.2 컴포넌트 명세

| 컴포넌트 | 종류 | 주요 props | 책임 |
| --- | --- | --- | --- |
| Header | Client | \- | 로고, CategoryNav, 현재 경로 기준 active |
| Hero | Client | `onExplore?` | 소개 문구, 버튼, fade-in |
| HobbyExplorer | Client | `hobbies` | `selectedCategory` 상태, 필터링, 스크롤 대상 영역 |
| CategoryFilter | Client | `current`, `mode`, `onSelect?` | 칩 4개. `state`는 버튼, `link`는 링크 |
| CategoryHeader | Server | `category` | 카테고리명, 소개 문구, 홈으로 링크 |
| HobbyGrid | 표현 | `hobbies` | 반응형 그리드 (`design.md` 6.2), 0개면 EmptyState |
| HobbyCard | 표현 | `hobby` | 썸네일(`next/image`), 배지, 이름, 설명 |
| EmptyState | 표현 | `onReset?` / `href` | ST-03 안내와 '전체 보기' |

### 8.3 파일 위치 (PRD 5장 기준)

| 대상 | 경로 |
| --- | --- |
| 레이아웃 | `src/app/layout.tsx` |
| 루트 | `src/app/page.tsx` |
| 카테고리 | `src/app/category/[slug]/page.tsx` |
| 404 / 오류 | `src/app/not-found.tsx`, `src/app/error.tsx` |
| 컴포넌트 | `src/components/` (Header, Hero, HobbyExplorer, CategoryFilter, CategoryHeader, HobbyGrid, HobbyCard, EmptyState) |
| 데이터 | `src/data/hobbies.ts` (취미 18개, 카테고리 메타, 조회 함수) |

데이터 흐름: `data/hobbies.ts` → 페이지(Server)가 import → props로 전달 → 필터링은 루트는 `HobbyExplorer` 내부 상태, 카테고리 페이지는 slug로 서버에서 선택.

---

## 9. 상단바 / 하단바 (Header & Footer)

| 요소 | 포함 | 구성 |
| --- | --- | --- |
| 상단바 (Top Bar) | 포함, 모든 페이지 공통 | 로고(홈 링크), 카테고리 링크 3개(운동형, 지능형, 예술형), active 표시 |
| 하단바 (Footer) | 미포함 | \- |

---

## 10. 기술 스택 고려 (Next.js App Router 기준)

| 항목 | 방침 |
| --- | --- |
| 라우팅 | App Router. `category/[slug]` 동적 라우트 + `generateStaticParams`로 3개 slug 정적 생성 |
| `params` | Next.js 15 이상은 Promise이므로 `await params` (설치 후 버전 확인) |
| 잘못된 slug | `notFound()` 호출 |
| 메타데이터 | 카테고리 페이지는 `generateMetadata`로 title 설정 (Server) |
| 현재 경로 | `usePathname()`으로 Top Bar active 판단 (Header만 Client) |
| Client 경계 | Header, Hero, HobbyExplorer, CategoryFilter, error.tsx만 `use client`. 나머지는 Server 기본 |
| 이미지 | `next/image`, 고정 비율 컨테이너 + `sizes` 지정 (NFR-05, ST-04) |
| 상태 관리 | 라이브러리 없이 `useState` 하나 (`selectedCategory`) |
| 데이터 | 정적 import, 네트워크 요청 없음 |

---

## 11. 루트 페이지 필터 갱신 규칙 (ADR-002 상세)

루트에서는 Hero와 URL을 유지한 채 필터 상태에 따라 목록만 갱신한다.

| 구분 | 내용 |
| --- | --- |
| 유지 | URL(`/`), Top Bar, Hero, 현재 스크롤 위치 (칩 클릭 시 맨 위로 튀지 않는다) |
| 갱신 | 칩 active 표시, 카드 그리드 (선택된 카테고리의 카드만) |
| 상태 | `selectedCategory: 'all' \| CategorySlug`, 초기값 `'all'` |
| 0건 | EmptyState 표시 (ST-03, 방어용) |
| 정렬 | 다루지 않음 (PRD 6.2) |
| 한계 | 브라우저 뒤로 가기가 필터를 되돌리지 않고, 새로고침하면 '전체'로 돌아가며, 필터된 목록은 링크로 공유할 수 없다. 이 한계가 문제가 되면 쿼리스트링 방식으로 전환한다 |
| 초기화 | 다른 페이지로 이동했다가 돌아오면 '전체' |
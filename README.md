# HobbyFind-Starter

[코딩 몰라도 누구나 가능! AI로 나만의 서비스 만들기](https://fastcampus.co.kr/b2g_kdc_game) 강의의 과제입니다.

새로운 취미를 가볍게 둘러보고 관심 분야를 찾아볼 수 있는 취미 탐색 웹사이트로서, 회원가입 없이 운동형, 지능형, 예술형 카테고리의 취미 18가지를 확인할 수 있습니다.

**라이브 데모:** [hobbyfind-starter-nu.vercel.app](https://hobbyfind-starter-nu.vercel.app/)

## 주요 기능

- 18개 취미를 카드 그리드로 탐색
- 운동형·지능형·예술형 카테고리별 필터링과 전용 페이지
- 로컬 이미지와 정적 데이터를 사용해 콘텐츠 표시
- 모바일, 태블릿, 데스크톱 화면에 대응하는 반응형 레이아웃
- 잘못된 경로, 빈 목록, 이미지 로드 실패를 위한 안내 및 폴백

## 페이지

| 경로 | 설명 |
| --- | --- |
| `/` | Hero, 카테고리 필터, 전체 취미 목록 |
| `/category/sports` | 운동형 취미 6가지 |
| `/category/intellectual` | 지능형 취미 6가지 |
| `/category/artistic` | 예술형 취미 6가지 |
| 그 외 경로 | 404 안내 페이지 |

## 기술 스택

- Next.js 16 (App Router)
- React 19, TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React

## 로컬 실행

저장소를 내려받고 프로젝트 디렉터리에서 의존성을 설치합니다.

```bash
git clone https://github.com/euansterling/hobbyfind-starter.git
cd hobbyfind-starter
npm install
```

개발 서버를 실행합니다.

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 엽니다.

## 사용 가능한 명령어

| 명령어 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 실행 |
| `npm run lint` | ESLint 검사 |
| `npm run build` | 프로덕션 빌드 |
| `npm run start` | 프로덕션 서버 실행 (`npm run build` 실행 후) |

## 프로젝트 구조

```text
src/
├── app/                 # 홈, 카테고리, 오류 페이지
├── components/          # 화면 및 기능 컴포넌트
└── data/hobbies.ts      # 카테고리와 취미 정적 데이터
public/thumbnails/       # 취미 썸네일 이미지
```

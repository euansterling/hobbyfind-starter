# Issue Log

| 항목 | 내용 |
| --- | --- |
| 날짜 | 2026-12-10 |
| 이슈 | Next.js Image LCP warning |
| 상태 | LCP 이미지 로딩 수정 및 로컬 검증 완료. 원격 반영 대기. |
| 증상 | Next.js 개발 콘솔에서 뷰포트에 따라 `running.jpg` 또는 `swimming.jpg`가 LCP 이미지로 감지되고, 해당 이미지가 lazy 로드된다는 경고가 간헐적으로 나타났다. |
| 원인 | Next.js 16은 실제 LCP 후보가 `loading="lazy"`인 경우 경고한다. 이전 수정은 Hero의 큰 러닝 이미지와 카테고리 첫 카드만 eager 처리했지만, Hero의 다른 이미지와 첫 카드 행의 이미지들은 lazy 상태였다. 동일한 러닝 이미지를 Hero와 첫 카드가 함께 사용하므로 경고 이미지가 `running.jpg`로 보일 때도 어느 렌더링이 후보인지 구별할 필요가 있었다. |
| 해결 | 큰 Hero 러닝 이미지만 eager 로드하고 `fetchPriority="high"`를 지정한다. 홈 및 카테고리 그리드에서는 최대 열 수(4개)에 해당하는 첫 카드들을 eager 로드하고 나머지는 lazy 로드를 유지한다. Next.js 문서는 뷰포트에 따라 LCP 후보가 달라지는 경우 단일 `preload` 대신 필요한 above-the-fold 이미지에 `loading="eager"`를 사용하도록 안내한다. |
| 검증 | 로컬 개발 서버에서 1026×768 뷰포트의 기존 경고를 재현했다. 수정 후 홈과 세 카테고리 경로를 375×812, 1026×768, 1440×900에서 각각 확인했으며 12개 조합 모두 LCP 경고가 없었다. `npm run lint`, `npx tsc --noEmit`, `npm run build`가 통과했다. Production 브라우저에서 홈은 21개 중 5개 eager/16개 lazy, 카테고리는 6개 중 4개 eager/2개 lazy로 확인했고, eager 이미지 모두 로드되며 콘솔 오류·경고가 없었다. PerformanceObserver는 홈의 최종 LCP 후보로 Hero 러닝 이미지, 운동형 페이지의 후보로 수영 이미지를 확인했다. |
| Preload 참고 | 코드에서 `preload` 속성을 직접 추가하지 않았다. Next/React가 eager 이미지에 대해 자동 생성하는 이미지 preload 힌트는 홈 5개, 카테고리 4개였다. |
| 배포 | 수정은 아직 GitHub/Vercel에 반영되지 않았다. 검증 후 코드를 푸시하고 배포를 갱신해야 한다. |

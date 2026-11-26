# KINETIC — Move Beyond Limits

KINETIC은 운동 프로그램과 가이드, 챌린지, 커뮤니티 모임, 스포츠 저널을 한곳에서 탐색하는 스포츠 플랫폼입니다.

## 실행

Node.js 20.19 이상 또는 22.12 이상 환경에서 실행합니다.

```bash
npm install
npm run dev
```

프로덕션 빌드는 `npm run build`, 로컬 빌드 미리보기는 `npm run preview`를 사용합니다. Vite의 `base: './'` 설정과 `HashRouter`를 사용해 정적 호스팅의 하위 경로 및 새로고침에 대응합니다.

## 주요 기능

- 종목별 운동 프로그램 필터 및 상세 가이드
- 챌린지 참여, 미션 완료, 진행률 계산
- 커뮤니티 모임 신청 및 취소
- 운동 콘텐츠와 저널 저장
- MY ACTIVITY 통합 현황
- `kinetic-activity-v1` 키를 접두사와 회원 ID를 사용하는 브라우저 localStorage 저장

테스트 계정과 활동 기록은 현재 브라우저에 저장됩니다. 계정 기능은 HTTPS 또는 localhost에서 사용할 수 있습니다. 모임 신청은 실제 예약으로 이어지지 않습니다.

## 구조

| 경로 | 역할 |
| --- | --- |
| `src/components/` | 공통 레이아웃, Hero, 티커, 캠페인, 콘텐츠 카드 |
| `src/pages/` | 홈, 상세, MY ACTIVITY, Not Found 페이지 |
| `src/data/` | 카테고리, 운동, 챌린지, 커뮤니티, 저널 데이터 |
| `src/hooks/` | 활동 저장 및 스크롤 reveal 로직 |
| `src/utils/media.js` | `import.meta.env.BASE_URL` 기반 에셋 경로 |
| `src/styles/pages.css` | 상세 및 활동 페이지 스타일 |
| `src/styles.css` | 기존 디자인을 계승한 공통·홈 스타일 |
| `public/media/` | 기존 이미지 및 Hero·캠페인 영상 |

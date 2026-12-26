# ATELIER FUTURA LAB

패션과 AI 실험을 질문, 조건, 판단, 결과로 나누어 기록하는 React 웹사이트입니다. [ATELIER FUTURA](https://heayounhwang.github.io/atelier-futura/)의 THE LAB에 글로만 있던 실험 기록을 직접 등록하고 고칠 수 있게 만들었습니다.

- 배포 주소: 준비 중
- 코드로 설명하는 React: [docs/react-notes.md](docs/react-notes.md)

## 화면

| 주소 | 화면 | 하는 일 |
| --- | --- | --- |
| `/` | 홈 | 소개와 최근 기록 3개 |
| `/experiments` | 목록 | 전체 기록, 분류 필터, 검색 |
| `/experiments/new` | 등록 | 입력하는 동안 목록 모습을 미리 보기 |
| `/experiments/:id` | 상세 | 기록 하나 보기, 삭제 |
| `/experiments/:id/edit` | 수정 | 저장된 내용을 불러와 고치기 |
| `/about` | 소개 | 탐구 주제와 기록 원칙 |
| 그 밖의 주소 | 404 | 페이지를 찾을 수 없다는 안내 |

## 기술 스택

| 역할 | 사용한 것 |
| --- | --- |
| 화면 | React 19, JavaScript |
| 주소 이동 | React Router 8 |
| 데이터베이스 | Supabase (PostgreSQL) |
| 개발과 빌드 | Vite 8, Oxlint |
| 스타일 | 순수 CSS. 색상과 간격은 CSS 변수로 관리하고 라이트, 다크 모드를 지원 |
| 배포 | Vercel |

## 로컬에서 실행하기

[Node.js](https://nodejs.org/) 22.22 이상이 필요합니다.

1. 패키지를 설치합니다.

   ```bash
   npm install
   ```

2. [Supabase](https://supabase.com/)에서 새 프로젝트를 만들고, SQL Editor에서 [supabase/setup.sql](supabase/setup.sql) 전체를 실행합니다. 테이블, 접근 권한, 첫 기록 4개가 만들어집니다.

3. `.env.example`을 복사해 `.env`로 저장하고 두 값을 채웁니다. Supabase 프로젝트의 Connect 창에서 볼 수 있습니다.

   | 이름 | 값 |
   | --- | --- |
   | `VITE_SUPABASE_URL` | 프로젝트 주소 (`https://….supabase.co`) |
   | `VITE_SUPABASE_PUBLISHABLE_KEY` | 공개용 키 (`sb_publishable_…`) |

4. 개발 서버를 켜고 <http://localhost:5173>을 엽니다.

   ```bash
   npm run dev
   ```

Windows PowerShell에서 "이 시스템에서 스크립트를 실행할 수 없으므로"라는 오류가 나오면 `npm` 대신 `npm.cmd`를 입력합니다.

| 명령 | 하는 일 |
| --- | --- |
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 배포용 파일을 `dist/`에 생성 |
| `npm run preview` | 빌드한 결과를 로컬에서 확인 |
| `npm run lint` | 코드 검사 |

## 배포하기

1. GitHub 저장소를 Vercel에서 Import합니다. Vite 프로젝트로 자동 인식됩니다.
2. Environment Variables에 `.env`와 같은 이름으로 두 값을 등록합니다.
3. Deploy를 누릅니다. 환경변수를 나중에 바꿨다면 다시 배포해야 적용됩니다.

`/experiments/3` 같은 주소로 바로 들어오거나 새로고침해도 열리도록 [vercel.json](vercel.json)에서 모든 주소를 `index.html`로 연결했습니다.

## 폴더 구조

```text
src/
├─ App.jsx               주소와 페이지 연결
├─ pages/                주소마다 하나씩 있는 화면
├─ components/
│  ├─ layout/            모든 페이지에 공통인 헤더, 푸터
│  ├─ ui/                주제와 상관없이 쓰는 컴포넌트 (Button, TextField, Loading …)
│  └─ experiments/       실험 기록에 맞춘 컴포넌트 (ExperimentForm, ExperimentList …)
├─ hooks/                데이터 조회, 테마, 알림 등 커스텀 훅
├─ contexts/             전역 알림을 제공하는 ToastProvider
├─ lib/                  Supabase 요청, 입력 검증, 필터 등 화면과 무관한 함수
└─ styles/               색상 기준과 화면 스타일
supabase/setup.sql       테이블, 권한, 첫 기록
```

## 과제 요구사항과 구현 위치

| 요구사항 | 구현 |
| --- | --- |
| 5개 이상의 라우트, 404 | [App.jsx](src/App.jsx)에 화면 6개와 `*` 경로 |
| 공통 레이아웃과 네비게이션 | [Layout.jsx](src/components/layout/Layout.jsx), [Header.jsx](src/components/layout/Header.jsx) |
| 재사용 컴포넌트 8개 이상 | [ui](src/components/ui) 10개, [experiments](src/components/experiments) 7개. 모두 props에 따라 표시나 동작이 달라짐 |
| 커스텀 훅으로 데이터 조회 분리 | [useExperiments.js](src/hooks/useExperiments.js), [useExperiment.js](src/hooks/useExperiment.js) |
| 원격 데이터 CRUD | [experimentsApi.js](src/lib/experimentsApi.js) |
| 제어 컴포넌트 폼, 필수값 검증, 제출 중 표시 | [ExperimentForm.jsx](src/components/experiments/ExperimentForm.jsx), [experimentForm.js](src/lib/experimentForm.js) |
| 로딩, 오류, 빈 상태 통일 | [Loading.jsx](src/components/ui/Loading.jsx), [ErrorState.jsx](src/components/ui/ErrorState.jsx), [EmptyState.jsx](src/components/ui/EmptyState.jsx)를 홈, 목록, 상세, 수정에서 함께 사용 |
| 상태 변경이 화면 변경으로 이어지는 지점 | 필터와 검색 → 목록, 입력값 → 미리보기, 저장과 삭제 → 알림, 테마 버튼 → 전체 색상 |
| 보너스 1. 전역 상태 | 알림을 Context로 관리: [ToastProvider.jsx](src/contexts/ToastProvider.jsx), [useToast.js](src/hooks/useToast.js) |
| 보너스 2. 메모이제이션 | [ExperimentListPage.jsx](src/pages/ExperimentListPage.jsx)의 `useMemo`, [ExperimentItem.jsx](src/components/experiments/ExperimentItem.jsx)의 `memo`, ToastProvider의 `useCallback` |

보너스 3(로그인과 보호 라우트)은 구현하지 않았습니다.

## 알아 둘 점

- 로그인이 없으므로 주소를 아는 사람은 누구나 기록을 등록하고 고치고 지울 수 있습니다. 공개되면 안 되는 내용은 적지 마세요.
- Supabase 무료 프로젝트는 7일 동안 사용이 적으면 일시 중지될 수 있습니다. 목록이 열리지 않으면 Supabase 대시보드에서 프로젝트를 다시 시작하세요.
- `.env`는 `.gitignore`에 들어 있어 GitHub에 올라가지 않습니다. Publishable key는 브라우저에 공개되어도 되는 키이고, Secret key는 이 프로젝트에서 쓰지 않습니다.

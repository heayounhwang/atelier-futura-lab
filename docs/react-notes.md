# 코드로 설명하는 React

과제 목표 다섯 가지를 이 프로젝트의 코드로 설명할 수 있게 정리한 노트입니다. 파일을 함께 열어 두고 읽으세요.

## 1. 컴포넌트는 왜 필요하고, 어떻게 나눴나

컴포넌트는 패턴 조각과 비슷합니다. 한 번 떠 두면 여러 옷에 다시 쓰고, 치수만 바꿔 재단할 수 있습니다. 이 치수에 해당하는 것이 props입니다.

예를 들어 [Button.jsx](../src/components/ui/Button.jsx)는 하나지만 `variant`에 따라 라임 버튼, 테두리 버튼, 삭제 버튼이 되고, `isLoading`을 주면 진행 표시가 붙습니다. 버튼 모양을 바꾸고 싶으면 이 파일만 고치면 됩니다.

나눈 기준은 세 가지입니다.

| 폴더 | 기준 | 예 |
| --- | --- | --- |
| `pages` | 주소 하나에 화면 하나. 데이터를 불러오고 어디로 이동할지 정합니다. | `ExperimentListPage` |
| `components/experiments` | 실험 기록의 내용을 아는 부품 | `ExperimentForm`, `ExperimentItem` |
| `components/ui` | 실험 기록을 몰라도 되는 부품. 다른 사이트에 가져가도 쓸 수 있습니다. | `Button`, `Loading`, `ConfirmDialog` |

등록 페이지와 수정 페이지는 같은 `ExperimentForm`을 씁니다. 시작값(`initialValues`)과 저장할 때 할 일(`onSubmit`)만 다르게 넘겨줍니다.

## 2. props와 state는 무엇이 다르고, state를 어디에 뒀나

- **props**는 부모가 내려 주는 값입니다. 받은 쪽에서 바꾸지 않습니다.
- **state**는 컴포넌트가 직접 갖고 있는 값입니다. `set…` 함수로 바꾸면 React가 그 컴포넌트를 다시 그립니다.

state는 그 값을 쓰는 컴포넌트들의 가장 가까운 공통 부모에 둡니다.

| state | 있는 곳 | 이유 |
| --- | --- | --- |
| `category`, `keyword` | [ExperimentListPage](../src/pages/ExperimentListPage.jsx) | 필터 버튼과 목록이 함께 쓰는 값이라 둘의 부모에 뒀습니다. |
| `values`, `touched`, `isSubmitting`, `submitError` | [ExperimentForm](../src/components/experiments/ExperimentForm.jsx) | 폼 안에서만 씁니다. |
| `isOpen`, `isDeleting`, `error` | [DeleteExperimentButton](../src/components/experiments/DeleteExperimentButton.jsx) | 삭제할 때만 필요해서 상세 페이지가 알 필요가 없습니다. |
| 불러온 기록, `status`, `error` | [useExperiments](../src/hooks/useExperiments.js), [useExperiment](../src/hooks/useExperiment.js) | 여러 페이지가 같은 방법으로 불러옵니다. |
| `theme` | [useTheme](../src/hooks/useTheme.js) | 헤더의 버튼이 바꾸고, 색은 CSS 변수가 바꿉니다. |
| `toast` | [ToastProvider](../src/contexts/ToastProvider.jsx) | 저장한 뒤 다른 페이지로 옮겨도 알림이 남아야 해서 전역에 뒀습니다. |

**내려가고 올라오는 흐름**은 [ExperimentFilters.jsx](../src/components/experiments/ExperimentFilters.jsx)에서 가장 잘 보입니다. 페이지가 `category`를 props로 내려 주고(하향), 버튼을 누르면 `onCategoryChange`로 페이지에 알립니다(상향). 페이지의 state가 바뀌면 필터와 목록이 함께 다시 그려집니다.

**계산할 수 있는 값은 state로 만들지 않았습니다.** 폼의 `errors`는 `values`에서, 화면에 보이는 목록은 `experiments`와 필터 값에서 매번 계산합니다. 따로 저장하면 두 값이 어긋날 수 있기 때문입니다.

## 3. useEffect는 언제 실행되나

useEffect는 화면을 그린 **뒤에** 실행됩니다. 데이터 요청처럼 React 바깥과 맞춰야 하는 일에 씁니다. 두 번째 자리의 배열(의존성)에 적은 값이 바뀌면 다시 실행됩니다.

| 파일 | 의존성 | 하는 일 |
| --- | --- | --- |
| [useExperiments](../src/hooks/useExperiments.js) | `limit`, `reloadCount` | 목록을 요청합니다. |
| [useExperiment](../src/hooks/useExperiment.js) | `id`, `reloadCount` | 기록 하나를 요청합니다. 주소의 id가 바뀌면 다른 기록을 다시 요청합니다. |
| [useTheme](../src/hooks/useTheme.js) | `theme` | `<html>`에 테마를 적습니다. |
| [usePageTitle](../src/hooks/usePageTitle.js) | `title` | 브라우저 탭 제목을 바꿉니다. |
| [ToastProvider](../src/contexts/ToastProvider.jsx) | `toast` | 4초 뒤 알림을 지우는 타이머를 켭니다. |
| [ConfirmDialog](../src/components/ui/ConfirmDialog.jsx) | `isOpen` | 확인 창을 열고 닫습니다. |
| [Layout](../src/components/layout/Layout.jsx) | `pathname`, `navigationType` | 새 페이지로 이동하면 맨 위로 올립니다. |

**데이터 요청과의 관계.** 요청을 컴포넌트 본문에 그냥 쓰면, 응답이 와서 state가 바뀌고, 다시 그려지면서 또 요청하는 일이 끝없이 반복됩니다. useEffect에 넣으면 처음 나타날 때와 의존성이 바뀔 때만 요청합니다. "다시 시도" 버튼은 `reloadCount`를 1 늘려서 effect를 다시 실행시킵니다.

**`return`으로 돌려주는 함수(정리 함수).** 화면을 떠나거나 effect가 다시 실행되기 직전에 불립니다. 데이터 훅에서는 `ignore`를 `true`로 바꿔서, 늦게 도착한 이전 응답이 새 화면을 덮어쓰지 못하게 합니다.

**개발 모드에서 요청이 두 번 보이는 이유.** [main.jsx](../src/main.jsx)의 `StrictMode`가 정리 함수를 제대로 만들었는지 확인하려고 effect를 한 번 더 실행합니다. 배포한 사이트에서는 한 번만 실행됩니다.

## 4. 로딩, 성공, 실패, 빈 상태를 어떻게 표현했나

데이터 훅은 `status` 값 하나로 지금 단계를 알려 줍니다. 페이지는 그 값을 보고 네 화면 중 하나를 그립니다. 홈, 목록, 상세, 수정 페이지가 모두 같은 방식입니다.

| 단계 | 조건 | 화면 |
| --- | --- | --- |
| 로딩 | `status === 'loading'` | `<Loading />` |
| 실패 | `status === 'error'` | `<ErrorState />`와 "다시 시도" 버튼 |
| 빈 상태 | `status === 'success'`인데 내용이 없음 | `<EmptyState />`와 다음에 할 일 |
| 성공 | `status === 'success'`이고 내용이 있음 | 목록이나 기록 |

Supabase는 요청이 실패해도 예외를 던지지 않고 `error`에 담아 돌려줍니다. [experimentsApi.js](../src/lib/experimentsApi.js)의 `request` 함수가 이것을 예외로 바꾸기 때문에, 훅과 폼에서는 `try/catch`로 처리할 수 있습니다.

## 5. 기능 하나를 처음부터 끝까지: 새 기록 저장

1. **라우팅.** 주소가 `/experiments/new`이면 [App.jsx](../src/App.jsx)가 `ExperimentNewPage`를 고릅니다.
2. **컴포넌트.** [ExperimentNewPage](../src/pages/ExperimentNewPage.jsx)가 `ExperimentForm`을 그리고, 폼은 `TextField`와 `SelectField`를 그립니다.
3. **이벤트.** 제목을 한 글자 입력하면 `onChange`가 `handleChange`를 부릅니다.
4. **상태.** `setValues`가 `values.title`을 바꿉니다.
5. **렌더링.** 폼이 다시 그려지면서 입력칸, 오류 문구, 오른쪽 미리보기가 함께 바뀝니다.
6. **제출 이벤트.** 저장 버튼을 누르면 `handleSubmit`이 입력값을 검사합니다. 문제가 있으면 첫 번째 문제 칸으로 커서를 옮기고 멈춥니다.
7. **제출 중.** `isSubmitting`이 `true`가 되어 버튼이 "저장하는 중"으로 바뀌고 입력칸이 잠깁니다.
8. **결과.** 성공하면 알림을 띄우고 새 기록의 상세 페이지로 이동합니다. 실패하면 `submitError`에 문구가 들어가 버튼 위에 표시되고, 입력한 내용은 그대로 남습니다.

이벤트가 상태를 바꾸고 화면이 따라오는 곳은 이 밖에도 있습니다.

| 이벤트 | 바뀌는 state | 달라지는 화면 |
| --- | --- | --- |
| 분류 버튼 클릭, 검색어 입력 | `category`, `keyword` | 목록과 개수 |
| 삭제하기 클릭 | `isOpen` | 확인 창 |
| 저장, 삭제 성공 | `toast` | 오른쪽 아래 알림 |
| 테마 버튼 클릭 | `theme` | 사이트 전체 색상 |

## 6. 보너스로 넣은 것

**Context(전역 상태).** 알림은 저장한 페이지가 사라진 뒤에도 보여야 합니다. 그래서 앱 전체를 감싸는 `ToastProvider`가 알림을 갖고, 페이지는 `useToast()`로 알림을 띄우는 함수만 꺼내 씁니다. props로 여러 단계를 거쳐 넘기지 않아도 됩니다.

**메모이제이션.** 검색어를 한 글자 입력할 때마다 목록 페이지는 다시 그려집니다.

- `useMemo`: 목록, 분류, 검색어가 그대로면 필터 계산을 다시 하지 않습니다.
- `memo(ExperimentItem)`: 내용이 그대로인 줄은 다시 그리지 않습니다.
- `useCallback`: 알림을 띄우는 함수를 항상 같은 함수로 유지해서, 알림이 뜨고 사라질 때 페이지까지 다시 그려지지 않게 합니다.

기록이 몇 개뿐일 때는 속도 차이를 느끼기 어렵습니다. 기록이 많아졌을 때를 위한 준비입니다.

## 7. 직접 확인해 보기

코드를 잠깐 바꿔 보면 설명하기가 훨씬 쉬워집니다. 확인한 뒤에는 되돌리세요.

1. **제어 컴포넌트.** `ExperimentFilters.jsx`에서 검색창의 `onChange` 줄을 지우고 글자를 입력해 보세요. 글자가 나타나지 않습니다. 입력칸의 내용을 state가 정하기 때문입니다.
2. **오류 화면.** 홈 화면에서 F12를 눌러 Network 탭의 "No throttling"을 "Offline"으로 바꾼 뒤, 헤더의 RECORDS를 눌러 보세요. 오류 화면이 나옵니다. 원래대로 돌리고 "다시 시도"를 누르면 목록이 나옵니다.
3. **memo.** `ExperimentItem.jsx`의 `return` 바로 위에 `console.log('다시 그림:', title);`을 넣으세요. 목록 페이지에서 F12의 Console 탭을 지운 뒤 검색창에 띄어쓰기를 입력하면 아무것도 찍히지 않습니다. 맨 아래 줄을 `export default ExperimentItem;`으로 바꾸고 다시 해 보면 입력할 때마다 모든 줄이 찍힙니다. 개발 모드에서는 `StrictMode` 때문에 같은 줄이 두 번씩 나옵니다.

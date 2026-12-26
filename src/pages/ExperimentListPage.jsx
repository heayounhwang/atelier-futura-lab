import { useMemo, useState } from 'react';
import ExperimentFilters from '../components/experiments/ExperimentFilters.jsx';
import ExperimentList from '../components/experiments/ExperimentList.jsx';
import Button from '../components/ui/Button.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import ErrorState from '../components/ui/ErrorState.jsx';
import Loading from '../components/ui/Loading.jsx';
import PageHeading from '../components/ui/PageHeading.jsx';
import { useExperiments } from '../hooks/useExperiments.js';
import { usePageTitle } from '../hooks/usePageTitle.js';
import { filterExperiments } from '../lib/filterExperiments.js';

export default function ExperimentListPage() {
  usePageTitle('실험 기록');
  const { experiments, status, error, reload } = useExperiments();

  // 필터 버튼과 목록이 함께 쓰는 값이라, 둘의 부모인 이 페이지에 둡니다.
  const [category, setCategory] = useState('all');
  const [keyword, setKeyword] = useState('');

  // 목록, 분류, 검색어 중 하나가 바뀔 때만 다시 계산합니다.
  const visibleExperiments = useMemo(
    () => filterExperiments(experiments, { category, keyword }),
    [experiments, category, keyword],
  );

  function resetFilters() {
    setCategory('all');
    setKeyword('');
  }

  return (
    <div className="page page--inner shell">
      <PageHeading
        kicker="THE LAB / RECORDS"
        title="질문에서 시작하는 실험 기록"
        description="실제 수행한 내용만 결과로 공개합니다."
      >
        <Button to="/experiments/new">새 기록 쓰기</Button>
      </PageHeading>

      {status === 'loading' && <Loading message="기록을 불러오는 중입니다." />}
      {status === 'error' && <ErrorState message={error} onRetry={reload} />}
      {status === 'success' && experiments.length === 0 && (
        <EmptyState title="표시할 데이터가 없습니다." message="첫 번째 실험 기록을 남겨 보세요.">
          <Button to="/experiments/new">새 기록 쓰기</Button>
        </EmptyState>
      )}
      {status === 'success' && experiments.length > 0 && (
        <>
          <ExperimentFilters
            category={category}
            keyword={keyword}
            onCategoryChange={setCategory}
            onKeywordChange={setKeyword}
          />
          <p className="result-count" role="status">
            기록 {experiments.length}개 중 {visibleExperiments.length}개
          </p>
          {visibleExperiments.length > 0 ? (
            <ExperimentList experiments={visibleExperiments} />
          ) : (
            <EmptyState
              title="조건에 맞는 기록이 없습니다."
              message="분류를 바꾸거나 다른 말로 찾아보세요."
            >
              <Button variant="secondary" onClick={resetFilters}>
                조건 지우기
              </Button>
            </EmptyState>
          )}
        </>
      )}
    </div>
  );
}

import { Link } from 'react-router';
import ExperimentList from '../components/experiments/ExperimentList.jsx';
import Button from '../components/ui/Button.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import ErrorState from '../components/ui/ErrorState.jsx';
import Loading from '../components/ui/Loading.jsx';
import { useExperiments } from '../hooks/useExperiments.js';
import { usePageTitle } from '../hooks/usePageTitle.js';

export default function HomePage() {
  usePageTitle();
  const { experiments, status, error, reload } = useExperiments({ limit: 3 });

  return (
    <div className="page">
      <section className="hero shell">
        <div className="hero__copy">
          <p className="eyebrow">THE LAB</p>
          <h1>
            정답보다,
            <br />
            새로운 <mark>질문</mark>을.
          </h1>
          <p className="hero__description">
            패션 실무자의 관점에서 시도하고,
            <br />
            오류와 수정까지 기록하는 실험실.
          </p>
          <div className="actions">
            <Button to="/experiments">기록 보러 가기 →</Button>
            <Button to="/experiments/new" variant="secondary">
              새 기록 쓰기
            </Button>
          </div>
        </div>
        <figure className="hero__art">
          <img
            src="/form-study.svg"
            width="900"
            height="1100"
            alt="패션의 곡선과 입체 구조를 재해석한 은빛 조형 콘셉트 그래픽"
          />
          <figcaption>
            <span className="micro">FORM STUDY / 001</span>
            <span>직접 제작한 SVG 콘셉트, 실제 작품 아님</span>
          </figcaption>
        </figure>
      </section>

      <section className="recent shell" aria-labelledby="recent-title">
        <div className="recent__heading">
          <h2 id="recent-title">최근 기록</h2>
          <Link className="text-link" to="/experiments">
            전체 보기 →
          </Link>
        </div>

        {status === 'loading' && <Loading message="기록을 불러오는 중입니다." />}
        {status === 'error' && <ErrorState message={error} onRetry={reload} />}
        {status === 'success' && experiments.length === 0 && (
          <EmptyState title="표시할 데이터가 없습니다." message="첫 번째 실험 기록을 남겨 보세요.">
            <Button to="/experiments/new">새 기록 쓰기</Button>
          </EmptyState>
        )}
        {status === 'success' && experiments.length > 0 && (
          <ExperimentList experiments={experiments} />
        )}
      </section>
    </div>
  );
}

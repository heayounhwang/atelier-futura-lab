import { Link, useNavigate, useParams } from 'react-router';
import DeleteExperimentButton from '../components/experiments/DeleteExperimentButton.jsx';
import ExperimentRecord from '../components/experiments/ExperimentRecord.jsx';
import StatusTag from '../components/experiments/StatusTag.jsx';
import Button from '../components/ui/Button.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import ErrorState from '../components/ui/ErrorState.jsx';
import Loading from '../components/ui/Loading.jsx';
import { useExperiment } from '../hooks/useExperiment.js';
import { usePageTitle } from '../hooks/usePageTitle.js';
import { useToast } from '../hooks/useToast.js';
import { formatDate } from '../lib/formatDate.js';
import { CATEGORIES, getLabel } from '../lib/options.js';

export default function ExperimentDetailPage() {
  const { id } = useParams(); // 주소가 /experiments/3이면 id는 '3'입니다.
  const navigate = useNavigate();
  const showToast = useToast();
  const { experiment, status, error, reload } = useExperiment(id);
  usePageTitle(experiment?.title ?? '실험 기록');

  function handleDeleted() {
    showToast('기록을 삭제했습니다.');
    // replace를 쓰면 뒤로 가기를 눌러도 삭제한 기록의 주소로 돌아가지 않습니다.
    navigate('/experiments', { replace: true });
  }

  return (
    <div className="page page--inner shell">
      <Link className="text-link back-link" to="/experiments">
        ← 기록 목록
      </Link>

      {status === 'loading' && <Loading message="기록을 불러오는 중입니다." />}
      {status === 'error' && <ErrorState message={error} onRetry={reload} />}
      {status === 'success' && !experiment && (
        <EmptyState
          title="기록을 찾을 수 없습니다."
          message="삭제되었거나 주소가 잘못되었을 수 있습니다."
        >
          <Button to="/experiments">목록으로 가기</Button>
        </EmptyState>
      )}
      {status === 'success' && experiment && (
        <article>
          <header className="detail-heading">
            <div className="detail-heading__meta">
              <p className="micro">{getLabel(CATEGORIES, experiment.category)}</p>
              <StatusTag status={experiment.status} />
            </div>
            <h1>{experiment.title}</h1>
            <p className="detail-heading__dates">
              <span>등록 {formatDate(experiment.created_at)}</span>
              {experiment.updated_at !== experiment.created_at && (
                <span>마지막 수정 {formatDate(experiment.updated_at)}</span>
              )}
            </p>
          </header>
          <ExperimentRecord experiment={experiment} />
          <div className="actions detail-actions">
            <Button to={`/experiments/${id}/edit`}>수정하기</Button>
            <DeleteExperimentButton experiment={experiment} onDeleted={handleDeleted} />
          </div>
        </article>
      )}
    </div>
  );
}

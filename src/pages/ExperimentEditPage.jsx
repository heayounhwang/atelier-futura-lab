import { useNavigate, useParams } from 'react-router';
import ExperimentForm from '../components/experiments/ExperimentForm.jsx';
import Button from '../components/ui/Button.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import ErrorState from '../components/ui/ErrorState.jsx';
import Loading from '../components/ui/Loading.jsx';
import PageHeading from '../components/ui/PageHeading.jsx';
import { useExperiment } from '../hooks/useExperiment.js';
import { usePageTitle } from '../hooks/usePageTitle.js';
import { useToast } from '../hooks/useToast.js';
import { toFormValues } from '../lib/experimentForm.js';
import { updateExperiment } from '../lib/experimentsApi.js';

export default function ExperimentEditPage() {
  usePageTitle('기록 수정하기');
  const { id } = useParams();
  const navigate = useNavigate();
  const showToast = useToast();
  const { experiment, status, error, reload } = useExperiment(id);

  async function handleSubmit(values) {
    await updateExperiment(id, values);
    showToast('수정한 내용을 저장했습니다.');
    navigate(`/experiments/${id}`, { replace: true });
  }

  return (
    <div className="page page--inner shell">
      <PageHeading kicker="THE LAB / EDIT RECORD" title="기록 수정하기" />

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
        <ExperimentForm
          initialValues={toFormValues(experiment)}
          submitLabel="수정 내용 저장하기"
          onSubmit={handleSubmit}
          onCancel={() => navigate(`/experiments/${id}`)}
        />
      )}
    </div>
  );
}

import { useNavigate } from 'react-router';
import ExperimentForm from '../components/experiments/ExperimentForm.jsx';
import PageHeading from '../components/ui/PageHeading.jsx';
import { usePageTitle } from '../hooks/usePageTitle.js';
import { useToast } from '../hooks/useToast.js';
import { EMPTY_EXPERIMENT } from '../lib/experimentForm.js';
import { createExperiment } from '../lib/experimentsApi.js';

export default function ExperimentNewPage() {
  usePageTitle('새 기록 쓰기');
  const navigate = useNavigate();
  const showToast = useToast();

  // 저장에 실패하면 예외가 폼으로 전달되어, 이동하지 않고 폼에 오류가 표시됩니다.
  async function handleSubmit(values) {
    const { id } = await createExperiment(values);
    showToast('기록을 저장했습니다.');
    navigate(`/experiments/${id}`, { replace: true });
  }

  return (
    <div className="page page--inner shell">
      <PageHeading
        kicker="THE LAB / NEW RECORD"
        title="새 기록 쓰기"
        description="질문만 있어도 시작할 수 있습니다. 나머지는 실험하면서 채워 가세요."
      />
      <ExperimentForm
        initialValues={EMPTY_EXPERIMENT}
        submitLabel="기록 저장하기"
        onSubmit={handleSubmit}
        onCancel={() => navigate('/experiments')}
      />
    </div>
  );
}

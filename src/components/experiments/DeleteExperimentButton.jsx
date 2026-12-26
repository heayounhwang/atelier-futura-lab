import { useState } from 'react';
import { deleteExperiment } from '../../lib/experimentsApi.js';
import Button from '../ui/Button.jsx';
import ConfirmDialog from '../ui/ConfirmDialog.jsx';

// 삭제에만 필요한 상태(확인 창, 진행 중, 오류)는 상세 페이지가 아니라 이 버튼이 갖습니다.
// 삭제한 뒤 어디로 갈지는 페이지가 onDeleted로 정합니다.
export default function DeleteExperimentButton({ experiment, onDeleted }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState('');

  async function handleConfirm() {
    setIsDeleting(true);
    setError('');
    try {
      await deleteExperiment(experiment.id);
      onDeleted();
    } catch (deleteError) {
      setError(deleteError.message);
      setIsDeleting(false);
      setIsOpen(false);
    }
  }

  return (
    <>
      <Button variant="danger" onClick={() => setIsOpen(true)} isLoading={isDeleting}>
        삭제하기
      </Button>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <ConfirmDialog
        isOpen={isOpen}
        title="이 기록을 삭제할까요?"
        message={`‘${experiment.title}’ 기록이 지워지며 되돌릴 수 없습니다.`}
        confirmLabel="삭제하기"
        isBusy={isDeleting}
        onConfirm={handleConfirm}
        onCancel={() => setIsOpen(false)}
      />
    </>
  );
}

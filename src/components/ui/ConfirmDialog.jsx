import { useEffect, useRef } from 'react';
import Button from './Button.jsx';

export default function ConfirmDialog({
  isOpen,
  title,
  message,
  confirmLabel,
  isBusy = false,
  onConfirm,
  onCancel,
}) {
  const dialogRef = useRef(null);

  // <dialog>는 showModal()을 불러야 열리는 브라우저 기능이라, isOpen이 바뀔 때 effect에서 열고 닫습니다.
  useEffect(() => {
    if (!isOpen) return undefined;
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, [isOpen]);

  // Esc 키로 닫으면 브라우저가 close 이벤트를 보냅니다. 이때도 부모의 isOpen을 false로 맞춥니다.
  return (
    <dialog ref={dialogRef} className="dialog" aria-labelledby="dialog-title" onClose={onCancel}>
      <h2 id="dialog-title">{title}</h2>
      <p>{message}</p>
      <div className="actions">
        <Button variant="secondary" onClick={onCancel} disabled={isBusy}>
          취소
        </Button>
        <Button variant="danger" onClick={onConfirm} isLoading={isBusy}>
          {confirmLabel}
        </Button>
      </div>
    </dialog>
  );
}

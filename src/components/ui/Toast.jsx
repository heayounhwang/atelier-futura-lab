export default function Toast({ message, onClose }) {
  return (
    <div className="toast">
      <p>{message}</p>
      <button type="button" onClick={onClose} aria-label="알림 닫기">
        ×
      </button>
    </div>
  );
}

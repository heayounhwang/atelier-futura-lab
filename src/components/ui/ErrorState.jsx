import Button from './Button.jsx';

export default function ErrorState({ title = '기록을 불러오지 못했습니다.', message, onRetry }) {
  return (
    <div className="state state--error" role="alert">
      <p className="state__title">{title}</p>
      <p>{message}</p>
      <Button variant="secondary" onClick={onRetry}>
        다시 시도
      </Button>
    </div>
  );
}

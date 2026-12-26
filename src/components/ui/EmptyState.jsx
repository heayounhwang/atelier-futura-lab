// children에는 다음에 할 일을 안내하는 버튼을 넣습니다.
export default function EmptyState({ title, message, children }) {
  return (
    <div className="state">
      <p className="state__title">{title}</p>
      <p>{message}</p>
      {children}
    </div>
  );
}

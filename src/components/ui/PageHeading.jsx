// children에는 제목 옆에 둘 버튼을 넣습니다.
export default function PageHeading({ kicker, title, description, children }) {
  return (
    <header className="page-heading">
      <p className="micro">{kicker}</p>
      <div className="page-heading__row">
        <h1>{title}</h1>
        <div className="page-heading__side">
          {description && <p>{description}</p>}
          {children}
        </div>
      </div>
    </header>
  );
}

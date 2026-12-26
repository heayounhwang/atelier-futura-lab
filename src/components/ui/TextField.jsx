// 라벨, 입력칸, 안내 문구를 한 묶음으로 보여 줍니다. error가 있으면 안내 대신 오류를 표시합니다.
// value와 onChange는 rest에 담겨 입력칸으로 전달됩니다. 입력값은 이 컴포넌트가 아니라 부모가 갖고 있습니다.
export default function TextField({
  label,
  name,
  error,
  hint,
  required = false,
  multiline = false,
  ...rest
}) {
  const Control = multiline ? 'textarea' : 'input';
  const messageId = `${name}-message`;

  return (
    <div className="field">
      <label htmlFor={name}>
        {label}
        <span>{required ? '필수' : '선택'}</span>
      </label>
      <Control
        id={name}
        name={name}
        className={error ? 'has-error' : undefined}
        aria-invalid={Boolean(error)}
        aria-describedby={messageId}
        {...rest}
      />
      <p id={messageId} className={error ? 'field__message field__message--error' : 'field__message'}>
        {error || hint}
      </p>
    </div>
  );
}

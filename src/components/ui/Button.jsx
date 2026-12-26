import { Link } from 'react-router';

// to를 주면 페이지를 이동하는 링크, 주지 않으면 버튼이 됩니다.
// variant: primary(라임) | secondary(테두리) | danger(삭제)
export default function Button({
  variant = 'primary',
  to,
  isLoading = false,
  disabled = false,
  children,
  ...rest
}) {
  const className = `button button--${variant}`;

  if (to) {
    return (
      <Link className={className} to={to} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={className} disabled={disabled || isLoading} {...rest}>
      {isLoading && <span className="spinner" aria-hidden="true" />}
      {children}
    </button>
  );
}

import { Link, NavLink } from 'react-router';
import { useTheme } from '../../hooks/useTheme.js';

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <>
      <div className="top-note">
        <div className="shell">
          <span>FASHION × AI × BUSINESS</span>
          <span>가능성을 탐구하고, 과정을 기록합니다.</span>
        </div>
      </div>
      <header className="site-header">
        <div className="shell site-header__inner">
          <Link className="wordmark" to="/">
            ATELIER FUTURA
            <i aria-hidden="true" />
            <span>LAB</span>
          </Link>
          {/* NavLink는 지금 보고 있는 주소와 같으면 aria-current="page"를 붙입니다. */}
          <nav className="site-nav" aria-label="주 메뉴">
            <NavLink to="/experiments" end>
              RECORDS
            </NavLink>
            <NavLink to="/experiments/new">NEW RECORD</NavLink>
            <NavLink to="/about">ABOUT</NavLink>
          </nav>
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={isDark ? '라이트 모드로 전환' : '다크 모드로 전환'}
          >
            {isDark ? 'LIGHT ◐' : 'DARK ◑'}
          </button>
        </div>
      </header>
    </>
  );
}

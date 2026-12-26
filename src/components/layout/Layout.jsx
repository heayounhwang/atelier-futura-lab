import { useEffect } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router';
import Footer from './Footer.jsx';
import Header from './Header.jsx';

// 모든 페이지에 공통인 틀입니다. 주소에 맞는 페이지가 <Outlet /> 자리에 들어갑니다.
export default function Layout() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  // 새 페이지로 이동하면 맨 위에서 시작합니다. 뒤로 가기(POP)일 때는 브라우저에 맡깁니다.
  useEffect(() => {
    if (navigationType !== 'POP') window.scrollTo(0, 0);
  }, [pathname, navigationType]);

  return (
    <div className="app">
      <a className="skip" href="#main">
        본문으로 이동
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

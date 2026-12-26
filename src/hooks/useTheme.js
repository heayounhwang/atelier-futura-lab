import { useEffect, useState } from 'react';

const STORAGE_KEY = 'atelier-futura-lab-theme';

// 라이트 모드와 다크 모드를 전환합니다. 실제 색은 styles/tokens.css가 data-theme을 보고 바꿉니다.
export function useTheme() {
  // 첫 값은 index.html의 스크립트가 <html>에 적어 둔 테마를 이어받습니다.
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme);

  // <html>은 React가 그리는 영역 밖에 있으므로 theme이 바뀔 때마다 effect에서 맞춥니다.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    try {
      localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      // 저장이 막힌 브라우저에서도 지금 화면의 전환은 됩니다.
    }
  }

  return { theme, toggleTheme };
}

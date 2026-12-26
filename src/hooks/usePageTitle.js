import { useEffect } from 'react';

const SITE_NAME = 'ATELIER FUTURA LAB';

// 브라우저 탭에 보이는 제목을 페이지에 맞게 바꿉니다.
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  }, [title]);
}

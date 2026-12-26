import { createContext, useContext } from 'react';

// 저장한 뒤 다른 페이지로 이동해도 알림은 남아 있어야 하므로, 페이지가 아닌 전역(Context)에 둡니다.
export const ToastContext = createContext(null);

// 사용 예: const showToast = useToast(); showToast('기록을 저장했습니다.');
export function useToast() {
  return useContext(ToastContext);
}

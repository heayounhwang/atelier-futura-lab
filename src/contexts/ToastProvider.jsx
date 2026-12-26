import { useCallback, useEffect, useState } from 'react';
import Toast from '../components/ui/Toast.jsx';
import { ToastContext } from '../hooks/useToast.js';

const VISIBLE_TIME = 4000;

// 앱 전체를 감싸서 어느 페이지에서든 알림을 띄울 수 있게 합니다.
export default function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  // Context로 내려보내는 함수입니다. useCallback으로 같은 함수를 유지해서,
  // 알림이 뜨고 사라질 때 useToast를 쓰는 페이지까지 다시 그리지 않게 합니다.
  const showToast = useCallback((message) => {
    setToast({ id: Date.now(), message });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), VISIBLE_TIME);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <ToastContext value={showToast}>
      {children}
      <div className="toast-region" role="status">
        {toast && <Toast key={toast.id} message={toast.message} onClose={() => setToast(null)} />}
      </div>
    </ToastContext>
  );
}

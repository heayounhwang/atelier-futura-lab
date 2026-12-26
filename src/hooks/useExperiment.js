import { useEffect, useState } from 'react';
import { fetchExperiment } from '../lib/experimentsApi.js';

const LOADING = { id: null, status: 'loading', experiment: null, error: '' };

// 주소에서 받은 id로 기록 하나를 불러옵니다. 없는 기록이면 status는 success, experiment는 null입니다.
export function useExperiment(id) {
  const [state, setState] = useState(LOADING);
  const [reloadCount, setReloadCount] = useState(0);

  // id가 바뀌면 다른 기록이므로 다시 요청합니다.
  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        const experiment = await fetchExperiment(id);
        if (!ignore) setState({ id, status: 'success', experiment, error: '' });
      } catch (error) {
        if (!ignore) setState({ id, status: 'error', experiment: null, error: error.message });
      }
    }

    load();

    return () => {
      ignore = true;
    };
  }, [id, reloadCount]);

  function reload() {
    setState(LOADING);
    setReloadCount((count) => count + 1);
  }

  // id가 막 바뀐 순간에는 state에 이전 기록이 남아 있으므로, 새 응답이 올 때까지 로딩으로 봅니다.
  const { status, experiment, error } = state.id === id ? state : LOADING;
  return { status, experiment, error, reload };
}

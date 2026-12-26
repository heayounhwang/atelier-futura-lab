import { useEffect, useState } from 'react';
import { fetchExperiments } from '../lib/experimentsApi.js';

const LOADING = { status: 'loading', experiments: [], error: '' };

// 기록 목록을 불러옵니다. 화면은 status 값 하나로 로딩, 오류, 성공을 구분합니다.
// limit을 주면 최근 기록부터 그 개수만 가져옵니다.
export function useExperiments({ limit } = {}) {
  const [state, setState] = useState(LOADING);
  const [reloadCount, setReloadCount] = useState(0);

  // 화면이 처음 나타날 때 한 번 실행되고, limit이나 reloadCount가 바뀌면 다시 실행됩니다.
  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        const experiments = await fetchExperiments({ limit });
        if (!ignore) setState({ status: 'success', experiments, error: '' });
      } catch (error) {
        if (!ignore) setState({ status: 'error', experiments: [], error: error.message });
      }
    }

    load();

    // 응답이 오기 전에 화면을 떠났거나 새 요청이 시작됐으면 늦게 온 응답은 버립니다.
    return () => {
      ignore = true;
    };
  }, [limit, reloadCount]);

  function reload() {
    setState(LOADING);
    setReloadCount((count) => count + 1);
  }

  return { ...state, reload };
}

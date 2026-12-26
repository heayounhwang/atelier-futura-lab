import { supabase } from './supabaseClient.js';

// 데이터베이스와 주고받는 함수를 모은 파일입니다. 화면 코드는 Supabase를 직접 부르지 않습니다.

function getErrorMessage({ code, message }, status) {
  if (code === '42501') return '이 작업을 할 권한이 없습니다.';
  if (code === 'PGRST205') {
    return 'experiments 테이블을 찾을 수 없습니다. supabase/setup.sql을 실행했는지 확인하세요.';
  }
  if (status === 401) {
    return 'Supabase 키가 올바르지 않습니다. 환경변수 VITE_SUPABASE_PUBLISHABLE_KEY를 확인하세요.';
  }
  if (message.startsWith('AbortError')) {
    return '응답이 너무 늦어 요청을 중단했습니다. 저장이나 삭제 중이었다면 목록에서 반영됐는지 먼저 확인하세요.';
  }
  if (message.startsWith('TypeError')) {
    return '요청에 실패했습니다. 인터넷 연결을 확인하고 다시 시도하세요.';
  }
  return '요청에 실패했습니다. 잠시 후 다시 시도하세요.';
}

// Supabase는 요청이 실패해도 예외를 던지지 않고 error에 담아 돌려줍니다.
// 화면에서 try/catch로 처리할 수 있도록 여기서 예외로 바꿉니다.
async function request(buildQuery) {
  if (!supabase) {
    throw new Error(
      'Supabase 연결 정보가 없거나 올바르지 않습니다. 환경변수 VITE_SUPABASE_URL과 VITE_SUPABASE_PUBLISHABLE_KEY를 확인하세요.',
    );
  }

  const { data, error, status } = await buildQuery(supabase.from('experiments'));
  if (error) {
    console.error('Supabase 요청 실패:', error);
    throw new Error(getErrorMessage(error, status));
  }
  return data;
}

// 폼에서 받은 글의 앞뒤 공백을 지웁니다.
function toRow(values) {
  return Object.fromEntries(
    Object.entries(values).map(([name, value]) => [name, value.trim()]),
  );
}

export async function fetchExperiments({ limit } = {}) {
  return request((table) => {
    const query = table.select('*').order('created_at', { ascending: false });
    return limit ? query.limit(limit) : query;
  });
}

// 없는 기록이면 null을 돌려줍니다.
export async function fetchExperiment(id) {
  // /experiments/abc처럼 번호가 아닌 주소는 요청하지 않고 없는 기록으로 처리합니다.
  if (!/^\d{1,15}$/.test(id)) return null;
  return request((table) => table.select('*').eq('id', id).maybeSingle());
}

export async function createExperiment(values) {
  return request((table) => table.insert(toRow(values)).select('id').single());
}

export async function updateExperiment(id, values) {
  const row = { ...toRow(values), updated_at: new Date().toISOString() };
  const changed = await request((table) => table.update(row).eq('id', id).select('id'));
  // 바뀐 기록이 없어도 Supabase는 오류로 알려 주지 않으므로 직접 확인합니다.
  if (changed.length === 0) {
    throw new Error('수정할 기록을 찾을 수 없습니다. 이미 삭제되었을 수 있습니다.');
  }
}

export async function deleteExperiment(id) {
  const deleted = await request((table) => table.delete().eq('id', id).select('id'));
  if (deleted.length === 0) {
    throw new Error('삭제할 기록을 찾을 수 없습니다. 이미 삭제되었을 수 있습니다.');
  }
}

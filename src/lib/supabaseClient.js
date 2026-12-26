import { createClient } from '@supabase/supabase-js';

// 내 컴퓨터에서는 .env 파일, 배포한 사이트에서는 Vercel의 Environment Variables 값을 읽습니다.
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

function connect() {
  if (!url || !key) return null;

  try {
    return createClient(url, key, {
      db: {
        timeout: 12000, // 12초 안에 응답이 없으면 실패로 처리합니다.
        retry: false, // 자동 재시도를 기다리지 않고 바로 오류 화면과 '다시 시도' 버튼을 보여 줍니다.
      },
    });
  } catch (error) {
    // 주소 형식이 잘못되면 createClient가 예외를 던집니다. 앱 전체가 멈추지 않게 여기서 막습니다.
    console.error('Supabase 연결 정보를 확인하세요:', error);
    return null;
  }
}

// 연결 정보가 없으면 null입니다. 이때는 experimentsApi.js가 화면에 보여 줄 안내를 만듭니다.
export const supabase = connect();

// '2026-12-26T01:10:00+00:00' 같은 저장 형식을 '2026. 12. 26.'로 바꿉니다.
export function formatDate(value) {
  return new Date(value).toLocaleDateString('ko-KR');
}

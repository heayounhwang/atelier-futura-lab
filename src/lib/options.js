// 분류와 진행 상태의 선택지입니다. value는 데이터베이스에 저장하고 label은 화면에 보여 줍니다.
// 선택지를 바꾸면 supabase/setup.sql의 check 조건도 함께 바꿔야 합니다.
export const CATEGORIES = [
  { value: 'pattern', label: '패턴' },
  { value: 'fashion-ai', label: '패션 × AI' },
  { value: 'business-ai', label: '비즈니스 × AI' },
];

export const STATUSES = [
  { value: 'planned', label: '예정' },
  { value: 'in-progress', label: '진행 중' },
  { value: 'done', label: '완료' },
];

export function getLabel(options, value) {
  return options.find((option) => option.value === value)?.label ?? value;
}

// 등록과 수정 폼이 함께 쓰는 입력값 규칙입니다.
export const EMPTY_EXPERIMENT = {
  title: '',
  category: 'pattern',
  status: 'planned',
  question: '',
  conditions: '',
  judgment: '',
  result: '',
};

const TITLE_LIMIT = 100;
const TEXT_LIMIT = 2000;

// 불러온 기록에서 폼에 필요한 값만 꺼냅니다. id와 날짜는 폼에서 고치지 않습니다.
export function toFormValues(experiment) {
  return Object.fromEntries(
    Object.keys(EMPTY_EXPERIMENT).map((name) => [name, experiment[name]]),
  );
}

// 문제가 있는 항목만 { 항목 이름: 안내 문구 }로 돌려줍니다. 빈 객체면 제출할 수 있습니다.
export function validateExperiment(values) {
  const errors = {};

  if (!values.title.trim()) {
    errors.title = '제목을 입력해 주세요.';
  } else if (values.title.trim().length > TITLE_LIMIT) {
    errors.title = `제목은 ${TITLE_LIMIT}자 이내로 입력해 주세요.`;
  }

  if (!values.question.trim()) {
    errors.question = '이 실험을 시작한 질문을 입력해 주세요.';
  }

  // 실제로 수행한 내용만 결과로 공개한다는 원칙을 폼에서도 지킵니다.
  if (values.status === 'done' && !values.result.trim()) {
    errors.result = '완료한 기록에는 결과를 적어 주세요.';
  }

  ['question', 'conditions', 'judgment', 'result'].forEach((name) => {
    if (values[name].trim().length > TEXT_LIMIT) {
      errors[name] = `${TEXT_LIMIT.toLocaleString('ko-KR')}자 이내로 입력해 주세요.`;
    }
  });

  return errors;
}

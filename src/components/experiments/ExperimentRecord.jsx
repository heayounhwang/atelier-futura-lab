const FIELDS = [
  { name: 'question', label: '연구 질문' },
  { name: 'conditions', label: '비교할 조건' },
  { name: 'judgment', label: '전문가의 판단' },
  { name: 'result', label: '결과와 발견' },
];

// 상세 페이지의 본문입니다. 비어 있는 항목은 아직 기록하지 않았다고 표시합니다.
export default function ExperimentRecord({ experiment }) {
  return (
    <dl className="record">
      {FIELDS.map(({ name, label }) => (
        <div key={name} className={`record__row record__row--${name}`}>
          <dt>{label}</dt>
          {experiment[name] ? (
            <dd>{experiment[name]}</dd>
          ) : (
            <dd className="record__empty">아직 기록하지 않았습니다.</dd>
          )}
        </div>
      ))}
    </dl>
  );
}

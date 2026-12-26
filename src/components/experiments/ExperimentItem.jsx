import { memo } from 'react';
import { formatDate } from '../../lib/formatDate.js';
import { CATEGORIES, getLabel } from '../../lib/options.js';
import StatusTag from './StatusTag.jsx';

// 기록 하나를 한 줄로 보여 줍니다. 목록과 폼의 미리보기에서 함께 씁니다.
function ExperimentItem({ experiment }) {
  const { title, question, category, status, created_at: createdAt } = experiment;

  return (
    <article className="item">
      <p className="micro item__category">{getLabel(CATEGORIES, category)}</p>
      <div className="item__body">
        <h3>{title}</h3>
        <p>{question}</p>
      </div>
      <div className="item__status">
        <StatusTag status={status} />
      </div>
      {createdAt && (
        <time className="item__date" dateTime={createdAt}>
          {formatDate(createdAt)}
        </time>
      )}
    </article>
  );
}

// 검색어를 한 글자 입력할 때마다 목록 페이지가 다시 렌더링됩니다.
// memo로 감싸면 experiment가 그대로인 줄은 다시 그리지 않고 건너뜁니다.
export default memo(ExperimentItem);

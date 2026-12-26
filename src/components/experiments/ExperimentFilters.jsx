import { CATEGORIES } from '../../lib/options.js';

const FILTER_OPTIONS = [{ value: 'all', label: '전체' }, ...CATEGORIES];

// 선택한 값은 이 컴포넌트가 아니라 목록 페이지가 갖고 있습니다. 여기서는 보여 주고, 바뀌면 알리기만 합니다.
export default function ExperimentFilters({ category, keyword, onCategoryChange, onKeywordChange }) {
  return (
    <div className="filters">
      <div className="filters__categories" role="group" aria-label="분류">
        {FILTER_OPTIONS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className="filter"
            aria-pressed={category === value}
            onClick={() => onCategoryChange(value)}
          >
            {label}
          </button>
        ))}
      </div>
      <input
        type="search"
        className="filters__search"
        aria-label="제목과 질문에서 찾기"
        placeholder="제목이나 질문으로 찾기"
        value={keyword}
        onChange={(event) => onKeywordChange(event.target.value)}
      />
    </div>
  );
}

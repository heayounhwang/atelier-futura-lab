// 이미 불러온 목록에서 고른 분류와 검색어에 맞는 기록만 남깁니다. 서버에 다시 요청하지 않습니다.
export function filterExperiments(experiments, { category, keyword }) {
  const word = keyword.trim().toLowerCase();

  return experiments.filter((experiment) => {
    const matchesCategory = category === 'all' || experiment.category === category;
    const text = `${experiment.title} ${experiment.question}`.toLowerCase();
    return matchesCategory && text.includes(word);
  });
}

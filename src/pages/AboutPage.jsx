import Button from '../components/ui/Button.jsx';
import PageHeading from '../components/ui/PageHeading.jsx';
import { usePageTitle } from '../hooks/usePageTitle.js';

const TOPICS = [
  {
    label: '패턴',
    question: '어떤 선을 왜 고쳤을까?',
    description: '패턴의 변화와 수정 이유, 재가봉에서 달라진 점과 남아 있는 문제를 기록합니다.',
  },
  {
    label: '패션 × AI',
    question: '발상은 어떻게 형태가 될까?',
    description: 'AI의 디자인 아이디어를 패턴과 제작의 관점에서 살펴봅니다.',
  },
  {
    label: '비즈니스 × AI',
    question: '한 사람의 업무는 어디까지 확장될까?',
    description: '소규모 브랜드의 반복 업무와 AI 에이전트의 활용 가능성을 탐색합니다.',
  },
];

const PRINCIPLES = [
  '실제 수행한 내용만 결과로 공개합니다.',
  '모델, 조건, 시간, 비용, 오류와 전문가의 수정을 함께 기록합니다.',
  '체형, 소재, 제작 조건을 함께 적고 공개 가능한 자료만 사용합니다.',
];

export default function AboutPage() {
  usePageTitle('소개');

  return (
    <div className="page page--inner shell">
      <PageHeading
        kicker="ABOUT THE LAB"
        title="오류와 수정까지 기록하는 실험실"
        description="패션 실무자의 관점에서 시도하고, 그 과정을 공개합니다."
      >
        <Button to="/experiments">기록 보러 가기 →</Button>
      </PageHeading>

      <section className="about-section" aria-labelledby="topics-title">
        <h2 id="topics-title">무엇을 탐구하나요</h2>
        <ul className="topics">
          {TOPICS.map(({ label, question, description }) => (
            <li key={label}>
              <p className="micro">{label}</p>
              <h3>{question}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="about-section" aria-labelledby="principles-title">
        <h2 id="principles-title">어떻게 기록하나요</h2>
        <div>
          <ol className="principles">
            {PRINCIPLES.map((principle) => (
              <li key={principle}>{principle}</li>
            ))}
          </ol>
          <p className="lime-legend">라임은 기록 속 전문가의 판단을 표시하는 색입니다.</p>
        </div>
      </section>
    </div>
  );
}

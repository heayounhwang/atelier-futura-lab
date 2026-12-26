import { Link } from 'react-router';
import ExperimentItem from './ExperimentItem.jsx';

export default function ExperimentList({ experiments }) {
  return (
    <ul className="item-list">
      {experiments.map((experiment) => (
        <li key={experiment.id}>
          <Link to={`/experiments/${experiment.id}`}>
            <ExperimentItem experiment={experiment} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

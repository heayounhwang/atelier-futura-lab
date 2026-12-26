import { STATUSES, getLabel } from '../../lib/options.js';
import Tag from '../ui/Tag.jsx';

const TONES = { planned: 'outline', 'in-progress': 'lime', done: 'ink' };

export default function StatusTag({ status }) {
  return <Tag tone={TONES[status]}>{getLabel(STATUSES, status)}</Tag>;
}

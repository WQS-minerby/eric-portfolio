import { statusLabels } from '../data/portfolio.js';

export default function StatusBadge({ status }) {
  return <span className={`status status-${status}`}>{statusLabels[status] || status}</span>;
}

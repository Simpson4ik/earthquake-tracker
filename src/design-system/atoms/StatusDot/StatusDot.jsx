import { cx } from '../../utils/cx';
import './StatusDot.css';

/**
 * Декоративна кольорова точка стану. `tone`: 'success' | 'warning' | 'danger' | 'neutral';
 * `glow` додає світіння (для активних тривог). Стан має дублюватися текстом поруч.
 */
export function StatusDot({ tone = 'neutral', glow = false }) {
  return <span className={cx('ds-status-dot', `ds-status-dot--${tone}`, glow && 'ds-status-dot--glow')} aria-hidden="true" />;
}

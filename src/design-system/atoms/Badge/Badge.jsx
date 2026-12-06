import { cx } from '../../utils/cx';
import './Badge.css';

/**
 * Компактний індикатор значення чи стану.
 * `tone`: 'neutral' | 'primary' | 'success' | 'warning' | 'danger'; `size`: 'sm' | 'md' | 'lg'.
 */
export function Badge({ tone = 'neutral', size = 'md', className, children, ...badgeProps }) {
  return (
    <span {...badgeProps} className={cx('ds-badge', `ds-badge--${tone}`, `ds-badge--${size}`, className)}>
      {children}
    </span>
  );
}

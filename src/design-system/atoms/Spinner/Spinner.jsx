import { cx } from '../../utils/cx';
import './Spinner.css';

/**
 * Індикатор завантаження. `size`: 'sm' | 'md' | 'lg'.
 * Без `label` спінер декоративний (текст завантаження має бути поруч).
 */
export function Spinner({ size = 'md', tone = 'primary', label, className }) {
  return (
    <span
      className={cx('ds-spinner', `ds-spinner--${size}`, `ds-spinner--${tone}`, className)}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}

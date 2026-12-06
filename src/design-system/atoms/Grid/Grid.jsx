import { cx } from '../../utils/cx';
import './Grid.css';

/**
 * Адаптивна сітка карток: стільки колонок, скільки вміщується за мінімальної ширини.
 * `min`: 'card' (`--size-card-min`) | 'panel' (`--size-panel-min`); `gap`: 4 | 6.
 */
export function Grid({ as: Component = 'div', min = 'card', gap = 4, className, children, ...elementProps }) {
  return (
    <Component {...elementProps} className={cx('ds-grid', `ds-grid--min-${min}`, `ds-grid--gap-${gap}`, className)}>
      {children}
    </Component>
  );
}

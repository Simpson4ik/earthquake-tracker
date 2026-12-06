import { cx } from '../../utils/cx';
import './Card.css';

/**
 * Поверхня-контейнер для віджетів. Семантика задається через `as` ('div' | 'section' | 'article' |
 * 'header' | 'form' | 'main'…). `tone`: 'default' | 'danger'; `padding`: 'md' | 'lg'.
 */
export function Card({ as: Component = 'div', tone = 'default', padding = 'md', className, children, ...elementProps }) {
  return (
    <Component
      {...elementProps}
      className={cx('ds-card', `ds-card--${tone}`, `ds-card--padding-${padding}`, className)}
    >
      {children}
    </Component>
  );
}

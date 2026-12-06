import { cx } from '../../utils/cx';
import './List.css';

/**
 * Список без маркерів із роздільниками між елементами. `scrollable` обмежує висоту
 * (`--size-scroll-area`) і додає прокрутку. Елементи — `ListItem`.
 */
export function List({ as: Component = 'ul', scrollable = false, className, children, ...listProps }) {
  return (
    <Component {...listProps} className={cx('ds-list', scrollable && 'ds-list--scrollable', className)}>
      {children}
    </Component>
  );
}

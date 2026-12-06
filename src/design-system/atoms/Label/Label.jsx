import { cx } from '../../utils/cx';
import './Label.css';

/**
 * Підпис поля форми. `as="legend"` — для груп радіокнопок (`<fieldset>`).
 */
export function Label({ as: Component = 'label', className, children, ...labelProps }) {
  return (
    <Component {...labelProps} className={cx('ds-label', className)}>
      {children}
    </Component>
  );
}

import { cx } from '../../utils/cx';
/**
 * Вміст лише для екранних читачів (візуально прихований, але доступний).
 * Для живих оголошень передайте `aria-live`.
 */
export function VisuallyHidden({ as: Component = 'span', className, children, ...elementProps }) {
  return (
    <Component {...elementProps} className={cx('ds-visually-hidden', className)}>
      {children}
    </Component>
  );
}

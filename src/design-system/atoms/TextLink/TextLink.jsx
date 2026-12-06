import { cx } from '../../utils/cx';
import './TextLink.css';

/**
 * Посилання. Не залежить від роутера: компонент посилання передається через `as`
 * (напр. `as={Link}` з React Router), інакше рендериться звичайний `<a>`.
 * `variant`: 'primary' (акцентне) | 'subtle' (успадковує колір, підкреслення при наведенні);
 * `iconStart` — декоративна іконка перед текстом (напр. стрілка «←»).
 */
export function TextLink({ as: Component = 'a', variant = 'primary', iconStart, className, children, ...linkProps }) {
  return (
    <Component {...linkProps} className={cx('ds-text-link', `ds-text-link--${variant}`, className)}>
      {iconStart ? (
        <span className="ds-text-link__icon" aria-hidden="true">
          {iconStart}
        </span>
      ) : null}
      {children}
    </Component>
  );
}

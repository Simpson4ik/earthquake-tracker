import { cx } from '../../utils/cx';
import './Stack.css';

/**
 * Лейаут-примітив: розкладає дітей у стовпчик або рядок із відступом зі шкали токенів.
 * `gap`: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 (→ `--space-N`); `align`: 'start' | 'center' | 'end' | 'stretch' | 'baseline';
 * `justify`: 'start' | 'center' | 'end' | 'between'.
 */
export function Stack({
  as: Component = 'div',
  direction = 'column',
  gap = 4,
  align,
  justify,
  wrap = false,
  grow = false,
  className,
  children,
  ...elementProps
}) {
  return (
    <Component
      {...elementProps}
      className={cx(
        'ds-stack',
        `ds-stack--${direction}`,
        `ds-stack--gap-${gap}`,
        align && `ds-stack--align-${align}`,
        justify && `ds-stack--justify-${justify}`,
        wrap && 'ds-stack--wrap',
        grow && 'ds-stack--grow',
        className,
      )}
    >
      {children}
    </Component>
  );
}

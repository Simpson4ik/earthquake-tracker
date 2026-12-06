import { cx } from '../../utils/cx';
import './Text.css';

/**
 * Текст із типографічної шкали.
 * `size`: 'inherit' | 'xs' | 'sm' | 'md' | 'base' | 'stat'; `tone`: 'default' | 'soft' | 'muted' | 'primary' |
 * 'success' | 'warning' | 'danger' | 'inherit'; `weight`: 'regular' | 'medium' | 'semibold' | 'bold'.
 */
export function Text({
  as: Component = 'p',
  size = 'inherit',
  tone = 'default',
  weight,
  numeric = false,
  align,
  className,
  children,
  ...textProps
}) {
  return (
    <Component
      {...textProps}
      className={cx(
        'ds-text',
        `ds-text--size-${size}`,
        `ds-text--tone-${tone}`,
        weight && `ds-text--weight-${weight}`,
        numeric && 'ds-text--numeric',
        align && `ds-text--align-${align}`,
        className,
      )}
    >
      {children}
    </Component>
  );
}

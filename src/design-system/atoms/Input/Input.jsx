import { cx } from '../../utils/cx';
import '../../styles/control.css';

/**
 * Текстове поле. `size`: 'sm' | 'md'; `invalid` підсвічує помилку й ставить `aria-invalid`.
 * Контрольоване через нативні `value` / `onChange`.
 */
export function Input({ size = 'md', invalid = false, type = 'text', className, ...inputProps }) {
  return (
    <input
      {...inputProps}
      type={type}
      aria-invalid={invalid || undefined}
      className={cx('ds-control', `ds-control--${size}`, invalid && 'ds-control--invalid', className)}
    />
  );
}

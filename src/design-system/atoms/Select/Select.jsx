import { cx } from '../../utils/cx';
import '../../styles/control.css';

/**
 * Випадний список. `options`: масив `{ value, label }`; `size`: 'sm' | 'md'.
 */
export function Select({ options, size = 'md', invalid = false, className, ...selectProps }) {
  return (
    <select
      {...selectProps}
      aria-invalid={invalid || undefined}
      className={cx('ds-control', `ds-control--${size}`, invalid && 'ds-control--invalid', className)}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

import { cx } from '../../utils/cx';
import './Button.css';

/**
 * Базова кнопка дизайн-системи.
 * Вигляд задається лише через `variant` ('secondary' | 'primary' | 'danger' | 'danger-outline' | 'ghost')
 * і `size` ('sm' | 'md' | 'lg'); `shape`: 'default' | 'square' (кнопка-іконка, див. `IconButton`).
 * Решта пропсів передається нативному `<button>`.
 */
export function Button({
  variant = 'secondary',
  size = 'md',
  shape = 'default',
  fullWidth = false,
  iconStart,
  type = 'button',
  className,
  children,
  ...buttonProps
}) {
  return (
    <button
      {...buttonProps}
      type={type}
      className={cx(
        'ds-button',
        `ds-button--${variant}`,
        `ds-button--${size}`,
        shape === 'square' && 'ds-button--square',
        fullWidth && 'ds-button--full-width',
        className,
      )}
    >
      {iconStart ? (
        <span className="ds-button__icon" aria-hidden="true">
          {iconStart}
        </span>
      ) : null}
      {children}
    </button>
  );
}

import { Button } from '../Button/Button';

/**
 * Квадратна кнопка лише з іконкою (`Button shape="square"`). `label` обовʼязковий:
 * він стає доступною назвою й підказкою.
 */
export function IconButton({ icon, label, variant = 'ghost', size = 'md', ...buttonProps }) {
  return (
    <Button
      {...buttonProps}
      variant={variant}
      size={size}
      shape="square"
      iconStart={icon}
      aria-label={label}
      title={label}
    />
  );
}

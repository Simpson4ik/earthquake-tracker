import { cx } from '../../utils/cx';
import '../../styles/tableCell.css';
import './TableCell.css';

/**
 * Комірка тіла таблиці. `align`: 'start' | 'center' | 'end'; `compact` зменшує вертикальні відступи
 * (для комірок з кнопками-іконками); `nowrap` забороняє перенесення (дати, числа).
 * `as="th"` + `scope="row"` — заголовок рядка.
 */
export function TableCell({
  as: Component = 'td',
  align = 'start',
  compact = false,
  nowrap = false,
  children,
  ...cellProps
}) {
  return (
    <Component
      {...cellProps}
      className={cx(
        'ds-td',
        align !== 'start' && `ds-td--${align}`,
        compact && 'ds-td--compact',
        nowrap && 'ds-td--nowrap',
      )}
    >
      {children}
    </Component>
  );
}

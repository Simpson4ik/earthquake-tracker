import { cx } from '../../utils/cx';
import { ARIA_SORT, SORT_ARROW } from './sortIndicators';
import '../../styles/tableCell.css';
import './TableHeaderCell.css';

/**
 * Заголовок колонки таблиці. Якщо передано `onSort`, заголовок стає кнопкою сортування;
 * `sortDirection` ('asc' | 'desc' | undefined) показує активний напрям і виставляє `aria-sort`.
 * `align`: 'start' | 'center' | 'end'.
 */
export function TableHeaderCell({ align = 'start', sortDirection, onSort, children }) {
  const isSortable = Boolean(onSort);

  return (
    <th
      scope="col"
      className={cx('ds-th', align !== 'start' && `ds-th--${align}`, isSortable && 'ds-th--sortable')}
      aria-sort={isSortable ? (ARIA_SORT[sortDirection] ?? 'none') : undefined}
    >
      {isSortable ? (
        <button type="button" className="ds-th__sort-button" onClick={onSort}>
          {children}
          <span className="ds-th__arrow" aria-hidden="true">
            {SORT_ARROW[sortDirection] ?? ''}
          </span>
        </button>
      ) : (
        children
      )}
    </th>
  );
}

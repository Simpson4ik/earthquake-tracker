import { TableCell } from '../../atoms/TableCell/TableCell';
import { VisuallyHidden } from '../../atoms/VisuallyHidden/VisuallyHidden';
import { TableHeaderCell } from '../../molecules/TableHeaderCell/TableHeaderCell';
import { TableRow } from '../../molecules/TableRow/TableRow';
import './DataTable.css';

/**
 * Таблиця даних, що не знає про предметну область: усе задається описом колонок.
 *
 * - `columns`: `{ key, header, render(row), sortable?, align?: 'start'|'center'|'end', compact?, nowrap?, rowHeader? }[]`;
 *   `rowHeader` робить комірки колонки заголовками рядків (`<th scope="row">`);
 * - `rows` + `getRowKey(row)` — дані та стабільний ключ рядка;
 * - `sort` (`{ key, direction }`) + `onSortChange(key)` — кероване сортування;
 * - `onRowActivate(row)` — клік по рядку (дрілдаун);
 * - `caption` — назва таблиці для екранних читачів.
 */
export function DataTable({ columns, rows, getRowKey, sort, onSortChange, onRowActivate, caption }) {
  return (
    <div className="ds-data-table">
      <table className="ds-data-table__table">
        {caption ? <VisuallyHidden as="caption">{caption}</VisuallyHidden> : null}
        <thead>
          <tr>
            {columns.map((column) => (
              <TableHeaderCell
                key={column.key}
                align={column.align}
                sortDirection={column.sortable && sort?.key === column.key ? sort.direction : undefined}
                onSort={column.sortable && onSortChange ? () => onSortChange(column.key) : undefined}
              >
                {column.header}
              </TableHeaderCell>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <TableRow key={getRowKey(row)} onActivate={onRowActivate ? () => onRowActivate(row) : undefined}>
              {columns.map((column) => (
                <TableCell
                  key={column.key}
                  as={column.rowHeader ? 'th' : 'td'}
                  scope={column.rowHeader ? 'row' : undefined}
                  align={column.align}
                  compact={column.compact}
                  nowrap={column.nowrap}
                >
                  {column.render(row)}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </tbody>
      </table>
    </div>
  );
}

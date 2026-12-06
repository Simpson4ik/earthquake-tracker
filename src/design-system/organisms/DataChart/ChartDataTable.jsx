import { DataTable } from '../DataTable/DataTable';

/**
 * Таблиця даних графіка — текстова альтернатива SVG для екранних читачів.
 * Рендериться як звичайна `DataTable`; щоб приховати її візуально поруч із графіком,
 * обгорніть у `<VisuallyHidden as="div">`.
 */
export function ChartDataTable({ caption, data, rowKey, labelKey, valueKey, labelHeader, valueHeader }) {
  const columns = [
    { key: labelKey, header: labelHeader, rowHeader: true, render: (point) => point[labelKey] },
    { key: valueKey, header: valueHeader, align: 'end', render: (point) => point[valueKey] },
  ];

  return <DataTable caption={caption} columns={columns} rows={data} getRowKey={(point) => point[rowKey]} />;
}

import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import { DataTable } from './DataTable';
import { Badge } from '../../atoms/Badge/Badge';
import { IconButton } from '../../atoms/IconButton/IconButton';
import { TextLink } from '../../atoms/TextLink/TextLink';

const ROWS = [
  { id: 'a', place: '75 km SSE of Vilyuchinsk, Russia', magnitude: 4.8, depth: 75.9, time: '06.12, 21:50' },
  { id: 'b', place: '54 km NW of Toyah, Texas', magnitude: 3.4, depth: 7.1, time: '06.12, 21:42' },
  { id: 'c', place: "D'Entrecasteaux Islands region", magnitude: 6.1, depth: 10.0, time: '06.12, 14:21' },
  { id: 'd', place: '1 km NNE of Palomas, Puerto Rico', magnitude: 3.0, depth: 17.2, time: '06.12, 21:30' },
];

const toneOf = (magnitude) => (magnitude >= 6 ? 'danger' : magnitude >= 4 ? 'warning' : 'success');

const COLUMNS = [
  {
    key: 'place',
    header: 'Місце',
    sortable: true,
    render: (row) => (
      <TextLink href="#" variant="subtle">
        {row.place}
      </TextLink>
    ),
  },
  {
    key: 'magnitude',
    header: 'Магнітуда',
    sortable: true,
    render: (row) => <Badge tone={toneOf(row.magnitude)}>M {row.magnitude.toFixed(1)}</Badge>,
  },
  { key: 'depth', header: 'Глибина, км', sortable: true, align: 'end', render: (row) => row.depth.toFixed(1) },
  { key: 'time', header: 'Час', nowrap: true, render: (row) => row.time },
  {
    key: 'favorite',
    header: 'Обране',
    align: 'center',
    compact: true,
    render: (row) => <IconButton icon="☆" label={`Додати «${row.place}» в обране`} />,
  },
];

const compareBy = (key) => (a, b) =>
  typeof a[key] === 'string' ? a[key].localeCompare(b[key]) : a[key] - b[key];

function SortableDataTable(args) {
  const [{ sort }, updateArgs] = useArgs();
  const sortedRows = sort
    ? args.rows.toSorted((a, b) => compareBy(sort.key)(a, b) * (sort.direction === 'asc' ? 1 : -1))
    : args.rows;

  const handleSortChange = (key) => {
    args.onSortChange(key);
    const direction = sort?.key === key && sort.direction === 'asc' ? 'desc' : 'asc';
    updateArgs({ sort: { key, direction } });
  };

  return <DataTable {...args} rows={sortedRows} onSortChange={handleSortChange} />;
}

export default {
  title: 'Organisms/DataTable',
  component: DataTable,
  args: {
    caption: 'Сейсмічні події',
    columns: COLUMNS,
    rows: ROWS,
    getRowKey: (row) => row.id,
    sort: { key: 'magnitude', direction: 'desc' },
    onSortChange: fn(),
    onRowActivate: fn(),
  },
  argTypes: {
    columns: { control: false },
    rows: { control: 'object' },
    getRowKey: { control: false },
    sort: { control: 'object', description: '`{ key, direction: "asc" | "desc" }`' },
  },
  render: SortableDataTable,
};

/** Клікніть заголовок колонки для сортування, рядок — для дрілдауну (дія в панелі Actions). */
export const Sortable = {};

export const Unsorted = { args: { sort: undefined } };

export const ReadOnly = {
  args: { sort: undefined, onSortChange: undefined, onRowActivate: undefined },
  render: (args) => <DataTable {...args} />,
};

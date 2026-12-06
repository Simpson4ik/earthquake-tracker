import { fn } from 'storybook/test';
import { TableHeaderCell } from './TableHeaderCell';

export default {
  title: 'Molecules/TableHeaderCell',
  component: TableHeaderCell,
  args: { children: 'Магнітуда', align: 'start' },
  argTypes: {
    align: { control: 'inline-radio', options: ['start', 'center', 'end'] },
    sortDirection: { control: 'inline-radio', options: [undefined, 'asc', 'desc'] },
    onSort: { control: false, description: 'Якщо передано — заголовок стає кнопкою сортування' },
    children: { control: 'text' },
  },
  decorators: [
    (Story) => (
      <table>
        <thead>
          <tr>{Story()}</tr>
        </thead>
      </table>
    ),
  ],
};

export const Static = {};

export const Sortable = { args: { onSort: fn() } };

export const SortedAscending = { args: { onSort: fn(), sortDirection: 'asc' } };

export const SortedDescending = { args: { onSort: fn(), sortDirection: 'desc' } };

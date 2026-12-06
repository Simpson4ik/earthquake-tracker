import { TableCell } from './TableCell';
import { IconButton } from '../IconButton/IconButton';

export default {
  title: 'Atoms/TableCell',
  component: TableCell,
  args: { children: '06.12, 21:50', align: 'start', compact: false, nowrap: false },
  argTypes: {
    align: { control: 'inline-radio', options: ['start', 'center', 'end'] },
    compact: { control: 'boolean' },
    nowrap: { control: 'boolean' },
    children: { control: 'text' },
  },
  decorators: [
    (Story) => (
      <table>
        <tbody>
          <tr>{Story()}</tr>
        </tbody>
      </table>
    ),
  ],
};

export const Default = {};

export const NumericEnd = { args: { children: '104.1', align: 'end' } };

export const CompactWithIcon = {
  args: { align: 'center', compact: true, children: <IconButton icon="☆" label="Додати в обране" /> },
};

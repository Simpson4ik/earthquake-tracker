import { fn } from 'storybook/test';
import { TableRow } from './TableRow';
import { Badge } from '../../atoms/Badge/Badge';
import { TableCell } from '../../atoms/TableCell/TableCell';
import { TextLink } from '../../atoms/TextLink/TextLink';

export default {
  title: 'Molecules/TableRow',
  component: TableRow,
  args: {
    children: (
      <>
        <TableCell>
          <TextLink href="#" variant="subtle">
            54 km NW of Toyah, Texas
          </TextLink>
        </TableCell>
        <TableCell>
          <Badge tone="success">M 3.4</Badge>
        </TableCell>
        <TableCell align="end">7.1</TableCell>
      </>
    ),
  },
  argTypes: {
    onActivate: { control: false, description: 'Клік по рядку (кліки по посиланнях/кнопках ігноруються)' },
    children: { control: false },
  },
  decorators: [
    (Story) => (
      <table>
        <tbody>{Story()}</tbody>
      </table>
    ),
  ],
};

export const Static = {};

/** Наведіть курсор: рядок підсвічується, посилання підкреслюється. */
export const Interactive = { args: { onActivate: fn() } };

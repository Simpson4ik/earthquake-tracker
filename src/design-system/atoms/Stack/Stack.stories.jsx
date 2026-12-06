import { Stack } from './Stack';
import { Badge } from '../Badge/Badge';

const GAPS = [0, 1, 2, 3, 4, 5, 6, 8];

const items = ['Перший', 'Другий', 'Третій'].map((label) => (
  <Badge key={label} tone="primary">
    {label}
  </Badge>
));

export default {
  title: 'Atoms/Stack',
  component: Stack,
  args: { direction: 'row', gap: 4, wrap: false, children: items },
  argTypes: {
    direction: { control: 'inline-radio', options: ['row', 'column'] },
    gap: { control: 'select', options: GAPS, description: 'Крок зі шкали `--space-N`' },
    align: { control: 'inline-radio', options: ['start', 'center', 'end', 'stretch', 'baseline'] },
    justify: { control: 'inline-radio', options: ['start', 'center', 'end', 'between'] },
    wrap: { control: 'boolean' },
    grow: { control: 'boolean', description: 'Займати вільне місце в батьківському рядку' },
    as: { control: 'text' },
    children: { control: false },
  },
};

export const Row = {};

export const Column = {
  args: { direction: 'column', align: 'start' },
};

export const SpaceBetween = {
  args: { justify: 'between' },
};

export const GapScale = {
  render: () => (
    <Stack gap={3}>
      {GAPS.map((gap) => (
        <Stack key={gap} direction="row" gap={gap}>
          {items}
        </Stack>
      ))}
    </Stack>
  ),
};

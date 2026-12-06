import { Tag } from './Tag';
import { Stack } from '../Stack/Stack';

export default {
  title: 'Atoms/Tag',
  component: Tag,
  args: { children: 'Redux Toolkit', tone: 'secondary', variant: 'mono' },
  argTypes: {
    tone: { control: 'inline-radio', options: ['secondary', 'primary', 'neutral'] },
    variant: { control: 'inline-radio', options: ['mono', 'caps'] },
    children: { control: 'text' },
  },
};

export const Playground = {};

export const Variants = {
  render: () => (
    <Stack direction="row" gap={3} align="center" wrap>
      <Tag>Recharts</Tag>
      <Tag tone="primary" variant="caps">
        USGS Seismic Monitor
      </Tag>
      <Tag tone="neutral">v1.0</Tag>
    </Stack>
  ),
};

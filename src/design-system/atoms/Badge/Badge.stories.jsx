import { Badge } from './Badge';
import { Stack } from '../Stack/Stack';

const TONES = ['neutral', 'primary', 'success', 'warning', 'danger'];
const SIZES = ['sm', 'md', 'lg'];

export default {
  title: 'Atoms/Badge',
  component: Badge,
  args: { children: 'M 4.8', tone: 'warning', size: 'md' },
  argTypes: {
    tone: { control: 'inline-radio', options: TONES, description: 'Семантичний колір' },
    size: { control: 'inline-radio', options: SIZES },
    children: { control: 'text' },
  },
};

export const Playground = {};

export const Tones = {
  render: (args) => (
    <Stack direction="row" gap={3} wrap>
      {TONES.map((tone) => (
        <Badge key={tone} {...args} tone={tone}>
          {tone}
        </Badge>
      ))}
    </Stack>
  ),
};

export const Sizes = {
  render: (args) => (
    <Stack direction="row" gap={3} align="center">
      {SIZES.map((size) => (
        <Badge key={size} {...args} size={size} />
      ))}
    </Stack>
  ),
};

/** Приклад використання в застосунку: шкала магнітуд (слабкі / помірні / сильні). */
export const MagnitudeScale = {
  render: () => (
    <Stack direction="row" gap={3}>
      <Badge tone="success">M 2.7</Badge>
      <Badge tone="warning">M 4.8</Badge>
      <Badge tone="danger">M 6.4</Badge>
    </Stack>
  ),
};

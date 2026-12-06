import { Text } from './Text';
import { Stack } from '../Stack/Stack';

const SIZES = ['xs', 'sm', 'md', 'base', 'stat'];
const TONES = ['default', 'soft', 'muted', 'primary', 'success', 'warning', 'danger'];

export default {
  title: 'Atoms/Text',
  component: Text,
  args: { children: 'Поточний збір загальної телеметрії', size: 'base', tone: 'default' },
  argTypes: {
    as: { control: 'inline-radio', options: ['p', 'span', 'div'] },
    size: { control: 'inline-radio', options: ['inherit', ...SIZES] },
    tone: { control: 'select', options: [...TONES, 'inherit'] },
    weight: { control: 'inline-radio', options: ['regular', 'medium', 'semibold', 'bold'] },
    align: { control: 'inline-radio', options: ['start', 'center', 'end'] },
    numeric: { control: 'boolean', description: 'Табличні цифри однакової ширини' },
    children: { control: 'text' },
  },
};

export const Playground = {};

export const Sizes = {
  render: () => (
    <Stack gap={2}>
      {SIZES.map((size) => (
        <Text key={size} size={size}>
          size=&quot;{size}&quot; — 1 234,5 км
        </Text>
      ))}
    </Stack>
  ),
};

export const Tones = {
  render: () => (
    <Stack gap={2}>
      {TONES.map((tone) => (
        <Text key={tone} tone={tone} weight="semibold">
          tone=&quot;{tone}&quot;
        </Text>
      ))}
    </Stack>
  ),
};

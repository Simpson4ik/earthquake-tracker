import { Spinner } from './Spinner';
import { Stack } from '../Stack/Stack';

export default {
  title: 'Atoms/Spinner',
  component: Spinner,
  args: { size: 'md', tone: 'primary', label: 'Завантаження' },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    tone: { control: 'inline-radio', options: ['primary', 'neutral'] },
    label: { description: 'Доступна назва; без неї спінер декоративний (aria-hidden)' },
  },
};

export const Playground = {};

export const Sizes = {
  render: (args) => (
    <Stack direction="row" gap={6} align="center">
      <Spinner {...args} size="sm" />
      <Spinner {...args} size="md" />
      <Spinner {...args} size="lg" />
    </Stack>
  ),
};

export const Neutral = {
  args: { tone: 'neutral' },
};

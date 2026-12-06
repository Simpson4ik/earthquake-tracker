import { fn } from 'storybook/test';
import { IconButton } from './IconButton';
import { Stack } from '../Stack/Stack';
import { Text } from '../Text/Text';

export default {
  title: 'Atoms/IconButton',
  component: IconButton,
  args: { icon: '☆', label: 'Додати в обране', variant: 'ghost', size: 'md', onClick: fn() },
  argTypes: {
    variant: { control: 'inline-radio', options: ['ghost', 'secondary', 'primary', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    label: { description: 'Доступна назва (aria-label) і підказка (title) — обовʼязкова' },
    icon: { control: 'text' },
  },
};

export const Playground = {};

export const Active = {
  args: {
    icon: (
      <Text as="span" tone="warning">
        ★
      </Text>
    ),
    label: 'Прибрати з обраного',
  },
};

export const Sizes = {
  render: (args) => (
    <Stack direction="row" gap={3} align="center">
      {['sm', 'md', 'lg'].map((size) => (
        <IconButton key={size} {...args} size={size} label={`Розмір ${size}`} />
      ))}
    </Stack>
  ),
};

export const Variants = {
  render: (args) => (
    <Stack direction="row" gap={3} align="center">
      {['ghost', 'secondary', 'primary', 'danger'].map((variant) => (
        <IconButton key={variant} {...args} variant={variant} icon="✕" label={`Варіант ${variant}`} />
      ))}
    </Stack>
  ),
};

import { fn } from 'storybook/test';
import { Button } from './Button';
import { Stack } from '../Stack/Stack';

const VARIANTS = ['secondary', 'primary', 'danger', 'danger-outline', 'ghost'];
const SIZES = ['sm', 'md', 'lg'];

export default {
  title: 'Atoms/Button',
  component: Button,
  args: {
    children: 'Кнопка',
    variant: 'secondary',
    size: 'md',
    fullWidth: false,
    disabled: false,
    onClick: fn(),
  },
  argTypes: {
    variant: { control: 'inline-radio', options: VARIANTS, description: 'Візуальний варіант' },
    size: { control: 'inline-radio', options: SIZES, description: 'Розмір (відступи й шрифт)' },
    shape: { control: 'inline-radio', options: ['default', 'square'], description: 'Форма: square — кнопка-іконка (див. IconButton)' },
    fullWidth: { control: 'boolean', description: 'Розтягнути на всю ширину контейнера' },
    disabled: { control: 'boolean' },
    iconStart: { control: 'text', description: 'Іконка перед текстом (декоративна)' },
    children: { control: 'text' },
  },
};

export const Playground = {};

export const Variants = {
  render: (args) => (
    <Stack direction="row" gap={3} wrap>
      {VARIANTS.map((variant) => (
        <Button key={variant} {...args} variant={variant}>
          {variant}
        </Button>
      ))}
    </Stack>
  ),
};

export const Sizes = {
  render: (args) => (
    <Stack direction="row" gap={3} align="center">
      {SIZES.map((size) => (
        <Button key={size} {...args} size={size}>
          Розмір {size}
        </Button>
      ))}
    </Stack>
  ),
};

export const Disabled = {
  args: { disabled: true, children: 'Недоступна' },
};

export const WithIcon = {
  args: { iconStart: '☀', children: 'Світла тема', size: 'sm' },
};

export const FullWidth = {
  args: { fullWidth: true, children: 'Скинути фільтри' },
  parameters: { layout: 'padded' },
};

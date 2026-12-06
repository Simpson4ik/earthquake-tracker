import { Input } from './Input';
import { Stack } from '../Stack/Stack';

export default {
  title: 'Atoms/Input',
  component: Input,
  args: { placeholder: 'Напр. Alaska…', size: 'md', invalid: false, disabled: false, 'aria-label': 'Пошук' },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    type: { control: 'select', options: ['text', 'search', 'number'] },
    invalid: { control: 'boolean', description: 'Стан помилки (рамка danger + aria-invalid)' },
    disabled: { control: 'boolean' },
  },
};

export const Playground = {};

export const States = {
  render: (args) => (
    <Stack gap={3}>
      <Input {...args} aria-label="Звичайне" placeholder="Звичайне" />
      <Input {...args} aria-label="З помилкою" placeholder="З помилкою" invalid />
      <Input {...args} aria-label="Недоступне" placeholder="Недоступне" disabled />
      <Input {...args} aria-label="Малий розмір" placeholder="Малий розмір" size="sm" />
    </Stack>
  ),
};

export const NumberInput = {
  args: { type: 'number', min: 0, max: 10, step: 0.1, placeholder: 'Без порогу', 'aria-label': 'Магнітуда' },
};

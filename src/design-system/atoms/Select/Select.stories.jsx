import { Select } from './Select';

const OPTIONS = [
  { value: 'hour', label: 'Остання година' },
  { value: 'day', label: 'Остання доба' },
  { value: 'week', label: 'Останній тиждень' },
];

export default {
  title: 'Atoms/Select',
  component: Select,
  args: { options: OPTIONS, defaultValue: 'day', size: 'md', invalid: false, disabled: false, 'aria-label': 'Період' },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    invalid: { control: 'boolean' },
    disabled: { control: 'boolean' },
    options: { description: 'Масив `{ value, label }`' },
  },
};

export const Playground = {};

export const Small = { args: { size: 'sm' } };

export const Invalid = { args: { invalid: true } };

export const Disabled = { args: { disabled: true } };

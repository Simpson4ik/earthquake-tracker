import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import { TextField } from './TextField';

function ControlledTextField(args) {
  const [, updateArgs] = useArgs();
  const handleValueChange = (value) => {
    args.onValueChange(value);
    updateArgs({ value });
  };
  return <TextField {...args} onValueChange={handleValueChange} />;
}

export default {
  title: 'Molecules/TextField',
  component: TextField,
  args: { label: 'Пошук за місцем', placeholder: 'Напр. Alaska…', value: '', type: 'search', onValueChange: fn() },
  argTypes: {
    type: { control: 'inline-radio', options: ['text', 'search', 'number'] },
    hint: { control: 'text' },
    invalid: { control: 'boolean' },
    disabled: { control: 'boolean' },
    onValueChange: { description: 'Викликається з рядком нового значення' },
  },
  render: ControlledTextField,
};

export const Default = {};

export const WithValue = { args: { value: 'Alaska' } };

export const NumberWithHint = {
  args: {
    label: 'Мінімальна магнітуда, M ≥',
    type: 'number',
    inputMode: 'decimal',
    min: 0,
    max: 10,
    step: 0.1,
    placeholder: 'Без порогу',
    hint: 'Від 0 до 10',
  },
};

export const Invalid = {
  args: { value: '42', invalid: true, hint: 'Значення має бути від 0 до 10', label: 'Магнітуда' },
};

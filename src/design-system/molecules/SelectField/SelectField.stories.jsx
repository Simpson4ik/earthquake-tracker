import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import { SelectField } from './SelectField';

function ControlledSelectField(args) {
  const [, updateArgs] = useArgs();
  const handleValueChange = (value) => {
    args.onValueChange(value);
    updateArgs({ value });
  };
  return <SelectField {...args} onValueChange={handleValueChange} />;
}

export default {
  title: 'Molecules/SelectField',
  component: SelectField,
  args: {
    label: 'Період',
    value: 'day',
    options: [
      { value: 'hour', label: 'Остання година' },
      { value: 'day', label: 'Остання доба' },
      { value: 'week', label: 'Останній тиждень' },
      { value: 'month', label: 'Останній місяць' },
    ],
    onValueChange: fn(),
  },
  argTypes: {
    hint: { control: 'text' },
    disabled: { control: 'boolean' },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
  },
  render: ControlledSelectField,
};

export const Default = {};

export const WithHint = { args: { hint: 'Дані USGS оновлюються щохвилини' } };

export const Disabled = { args: { disabled: true } };

import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import { SegmentedControl } from './SegmentedControl';

function ControlledSegmentedControl(args) {
  const [, updateArgs] = useArgs();
  const handleValueChange = (value) => {
    args.onValueChange(value);
    updateArgs({ value });
  };
  return <SegmentedControl {...args} onValueChange={handleValueChange} />;
}

export default {
  title: 'Molecules/SegmentedControl',
  component: SegmentedControl,
  args: {
    legend: 'Тип графіка',
    value: 'bar',
    options: [
      { value: 'bar', label: 'Стовпчики' },
      { value: 'line', label: 'Лінія' },
      { value: 'area', label: 'Область' },
    ],
    onValueChange: fn(),
  },
  argTypes: {
    value: { control: 'inline-radio', options: ['bar', 'line', 'area'] },
    options: { description: 'Масив `{ value, label }`' },
  },
  render: ControlledSegmentedControl,
};

export const Default = {};

export const TwoOptions = {
  args: {
    legend: 'Групування',
    value: 'time',
    options: [
      { value: 'time', label: 'У часі' },
      { value: 'magnitude', label: 'За магнітудою' },
    ],
  },
  argTypes: { value: { control: 'inline-radio', options: ['time', 'magnitude'] } },
};

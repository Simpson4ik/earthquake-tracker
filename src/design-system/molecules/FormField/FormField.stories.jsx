import { FormField } from './FormField';
import { Input } from '../../atoms/Input/Input';
import { Select } from '../../atoms/Select/Select';

export default {
  title: 'Molecules/FormField',
  component: FormField,
  args: { label: 'Пошук за місцем', htmlFor: 'form-field-story', hint: '', hintId: 'form-field-story-hint' },
  argTypes: {
    label: { control: 'text' },
    hint: { control: 'text', description: 'Підказка під полем (звʼязується через aria-describedby)' },
    children: { control: false, description: 'Контрол з `id`, що дорівнює `htmlFor`' },
  },
  render: (args) => (
    <FormField {...args}>
      <Input id={args.htmlFor} placeholder="Напр. Alaska…" aria-describedby={args.hint ? args.hintId : undefined} />
    </FormField>
  ),
};

export const WithInput = {};

export const WithHint = {
  args: { hint: 'Пошук без урахування регістру' },
};

export const WithSelect = {
  render: (args) => (
    <FormField {...args} label="Період">
      <Select
        id={args.htmlFor}
        defaultValue="day"
        options={[
          { value: 'hour', label: 'Остання година' },
          { value: 'day', label: 'Остання доба' },
        ]}
      />
    </FormField>
  ),
};

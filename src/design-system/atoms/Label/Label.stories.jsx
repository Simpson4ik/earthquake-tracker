import { Label } from './Label';
import { Input } from '../Input/Input';
import { Stack } from '../Stack/Stack';

export default {
  title: 'Atoms/Label',
  component: Label,
  args: { children: 'Пошук за місцем', htmlFor: 'label-story-input' },
  argTypes: {
    as: { control: 'inline-radio', options: ['label', 'legend'] },
    children: { control: 'text' },
  },
  render: (args) => (
    <Stack gap={1}>
      <Label {...args} />
      <Input id="label-story-input" placeholder="Напр. Alaska…" />
    </Stack>
  ),
};

export const Playground = {};

/** `as="legend"` — підпис групи радіокнопок усередині `<fieldset>`. */
export const AsLegend = {
  render: () => (
    <fieldset style={{ border: 'none', margin: 0, padding: 0 }}>
      <Label as="legend">Тип графіка</Label>
    </fieldset>
  ),
};

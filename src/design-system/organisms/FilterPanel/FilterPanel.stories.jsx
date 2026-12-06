import { fn } from 'storybook/test';
import { FilterPanel } from './FilterPanel';
import { SelectField } from '../../molecules/SelectField/SelectField';
import { TextField } from '../../molecules/TextField/TextField';

const PERIOD_OPTIONS = [
  { value: 'hour', label: 'Остання година' },
  { value: 'day', label: 'Остання доба' },
];

const fields = (
  <>
    <TextField label="Пошук за місцем" type="search" placeholder="Напр. Alaska…" value="" onValueChange={fn()} />
    <SelectField label="Період" options={PERIOD_OPTIONS} value="day" onValueChange={fn()} />
  </>
);

export default {
  title: 'Organisms/FilterPanel',
  component: FilterPanel,
  args: {
    title: 'Фільтри',
    status: 'Redux Toolkit',
    canReset: true,
    resetLabel: 'Скинути фільтри',
    onReset: fn(),
    children: fields,
  },
  argTypes: {
    status: { control: 'text', description: 'Мітка в шапці' },
    statusAnnouncement: { control: 'text', description: 'Оголошення для екранних читачів' },
    canReset: { control: 'boolean' },
    children: { control: false, description: 'Поля фільтрів (TextField, SelectField…)' },
  },
  decorators: [(Story) => <div style={{ maxWidth: 'var(--size-sidebar)' }}>{Story()}</div>],
};

export const Default = {};

export const Pending = {
  args: { status: 'оновлення…', statusAnnouncement: 'Оновлення результатів…' },
};

export const NothingToReset = { args: { canReset: false } };

export const WithoutReset = { args: { onReset: undefined } };

import { StatCard } from './StatCard';
import { Grid } from '../../atoms/Grid/Grid';

export default {
  title: 'Molecules/StatCard',
  component: StatCard,
  args: { label: 'Подій у вибірці', value: '46', caption: 'M 2.5+ · остання доба', captionTone: 'soft' },
  argTypes: {
    captionTone: { control: 'inline-radio', options: ['soft', 'danger', 'success', 'warning'], description: 'Колір підпису' },
  },
};

export const Neutral = {};

export const Danger = {
  args: { label: 'Пікова магнітуда', value: 'M 5.6', caption: "D'Entrecasteaux Islands region", captionTone: 'danger' },
};

export const Empty = {
  args: { value: '—', caption: 'Немає даних' },
};

/** Рядок KPI, як на дашборді. */
export const KpiRow = {
  render: () => (
    <Grid>
      <StatCard label="Подій у вибірці" value="46" caption="M 2.5+ · остання доба" />
      <StatCard label="Пікова магнітуда" value="M 5.6" caption="Papua New Guinea" captionTone="danger" />
      <StatCard label="Середня глибина" value="55.5 км" caption="Усереднено за вибіркою" />
      <StatCard label="Сильні події" value="0" caption="M ≥ 6.0" />
    </Grid>
  ),
};

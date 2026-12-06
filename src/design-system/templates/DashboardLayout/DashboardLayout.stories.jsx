import { DashboardLayout } from './DashboardLayout';
import { Card } from '../../atoms/Card/Card';
import { Grid } from '../../atoms/Grid/Grid';
import { Text } from '../../atoms/Text/Text';
import { CardHeader } from '../../molecules/CardHeader/CardHeader';
import { StatCard } from '../../molecules/StatCard/StatCard';

const placeholder = (title) => (
  <Card>
    <CardHeader title={title} />
    <Text tone="muted" size="md">
      Слот для віджета
    </Text>
  </Card>
);

export default {
  title: 'Templates/DashboardLayout',
  component: DashboardLayout,
  args: {
    summary: (
      <Grid as="section" aria-label="Показники">
        <StatCard label="Показник A" value="46" caption="Підпис" />
        <StatCard label="Показник B" value="M 5.6" caption="Підпис" tone="danger" />
        <StatCard label="Показник C" value="55.5 км" caption="Підпис" />
      </Grid>
    ),
    sidebar: (
      <>
        {placeholder('Фільтри')}
        {placeholder('Режим моніторингу')}
      </>
    ),
    children: (
      <>
        {placeholder('Графік подій')}
        {placeholder('Останні сейсмічні події')}
      </>
    ),
  },
  argTypes: {
    summary: { control: false, description: 'Рядок над сіткою (KPI)' },
    sidebar: { control: false, description: 'Бічна колонка' },
    children: { control: false, description: 'Основна колонка' },
  },
  parameters: { layout: 'padded' },
};

/** Зменште ширину вікна < 900px — колонки стануть одна під одною. */
export const Default = {};

import { DataChart } from './DataChart';
import { ChartDataTable } from './ChartDataTable';
import { VisuallyHidden } from '../../atoms/VisuallyHidden/VisuallyHidden';
import { Figure } from '../../molecules/Figure/Figure';
import { CHART_TOKENS } from '../../tokens/chartTokens';

const DATA = [
  { key: '00', label: '00:00', tooltipLabel: '06.12, 00:00', count: 3 },
  { key: '03', label: '03:00', tooltipLabel: '06.12, 03:00', count: 2 },
  { key: '06', label: '06:00', tooltipLabel: '06.12, 06:00', count: 5 },
  { key: '09', label: '09:00', tooltipLabel: '06.12, 09:00', count: 1 },
  { key: '12', label: '12:00', tooltipLabel: '06.12, 12:00', count: 4 },
  { key: '15', label: '15:00', tooltipLabel: '06.12, 15:00', count: 6 },
  { key: '18', label: '18:00', tooltipLabel: '06.12, 18:00', count: 2 },
  { key: '21', label: '21:00', tooltipLabel: '06.12, 21:00', count: 7 },
];

/**
 * `DataChart` — переюзабельний графік (Recharts) з одним рядом даних. Кольори — з токенів,
 * тож графік перефарбовується разом із темою. Поруч варто рендерити `ChartDataTable` —
 * приховану таблицю тих самих даних для екранних читачів.
 */
export default {
  title: 'Organisms/DataChart',
  component: DataChart,
  args: {
    data: DATA,
    type: 'bar',
    xKey: 'label',
    yKey: 'count',
    tooltipLabelKey: 'tooltipLabel',
    seriesName: 'Подій',
    height: CHART_TOKENS.height,
  },
  argTypes: {
    type: { control: 'inline-radio', options: ['bar', 'line', 'area'], description: 'Тип ряду' },
    height: { control: { type: 'number', step: 20 } },
    data: { control: 'object' },
  },
  render: (args) => (
    <Figure minHeight={args.height} caption="Кількість подій у кожному проміжку часу">
      <DataChart {...args} />
      <VisuallyHidden as="div">
        <ChartDataTable
          caption="Кількість подій у кожному проміжку часу"
          data={args.data}
          rowKey="key"
          labelKey={args.tooltipLabelKey}
          valueKey={args.yKey}
          labelHeader="Проміжок часу"
          valueHeader={args.seriesName}
        />
      </VisuallyHidden>
    </Figure>
  ),
};

export const Bar = {};

export const Line = { args: { type: 'line' } };

export const Area = { args: { type: 'area' } };

/** Один стовпчик / одна точка: для line/area показується маркер точки. */
export const SinglePoint = { args: { type: 'line', data: DATA.slice(0, 1) } };

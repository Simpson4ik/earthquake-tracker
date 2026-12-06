import { ChartDataTable } from './ChartDataTable';
import { VisuallyHidden } from '../../atoms/VisuallyHidden/VisuallyHidden';

const DATA = [
  { key: 'm2', range: 'M 2.0–2.5', count: 12 },
  { key: 'm25', range: 'M 2.5–3.0', count: 18 },
  { key: 'm3', range: 'M 3.0–3.5', count: 9 },
  { key: 'm35', range: 'M 3.5–4.0', count: 4 },
];

/**
 * Текстова альтернатива графіка на основі `DataTable` (перша колонка — заголовки рядків `th scope="row"`).
 * У застосунку рендериться поруч із `DataChart` всередині `VisuallyHidden`.
 */
export default {
  title: 'Organisms/ChartDataTable',
  component: ChartDataTable,
  args: {
    caption: 'Кількість подій у кожному діапазоні магнітуди',
    data: DATA,
    rowKey: 'key',
    labelKey: 'range',
    valueKey: 'count',
    labelHeader: 'Діапазон магнітуди',
    valueHeader: 'Подій',
  },
  argTypes: {
    data: { control: 'object' },
  },
};

export const Visible = {};

/** Так таблиця рендериться в застосунку: на екрані порожньо, але екранний читач її зачитає. */
export const Hidden = {
  render: (args) => (
    <VisuallyHidden as="div">
      <ChartDataTable {...args} />
    </VisuallyHidden>
  ),
};

import { Figure } from './Figure';
import { Spinner } from '../../atoms/Spinner/Spinner';
import { StatusMessage } from '../StatusMessage/StatusMessage';

export default {
  title: 'Molecules/Figure',
  component: Figure,
  args: {
    caption: 'Кількість подій у кожному проміжку часу',
    minHeight: 200,
    children: (
      <StatusMessage role="status" icon={<Spinner size="sm" />}>
        Завантаження графіка…
      </StatusMessage>
    ),
  },
  argTypes: {
    caption: { control: 'text' },
    minHeight: { control: { type: 'number', step: 20 }, description: 'Резерв висоти (px) під вміст' },
    children: { control: false },
  },
};

export const ReservedHeight = {};

export const NoCaption = { args: { caption: undefined } };

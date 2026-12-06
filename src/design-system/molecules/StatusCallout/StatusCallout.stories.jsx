import { StatusCallout } from './StatusCallout';
import { Card } from '../../atoms/Card/Card';

export default {
  title: 'Molecules/StatusCallout',
  component: StatusCallout,
  args: {
    tone: 'success',
    title: 'Стандартний моніторинг',
    children: 'Поточний збір загальної телеметрії з усіх підключених сейсмостанцій.',
  },
  argTypes: {
    tone: { control: 'inline-radio', options: ['success', 'warning', 'danger'] },
    title: { control: 'text' },
    children: { control: 'text' },
  },
  decorators: [(Story, { args }) => <Card tone={args.tone === 'danger' ? 'danger' : 'default'}>{Story()}</Card>],
};

export const Success = {};

export const Warning = {
  args: { tone: 'warning', title: 'Затримка даних', children: 'Останнє оновлення фіда понад 10 хвилин тому.' },
};

export const Danger = {
  args: { tone: 'danger', title: 'Критичний моніторинг', children: 'У списку лише сильні події (M ≥ 6.0).' },
};

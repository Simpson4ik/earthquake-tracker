import { fn } from 'storybook/test';
import { StatusMessage } from './StatusMessage';
import { Button } from '../../atoms/Button/Button';
import { Spinner } from '../../atoms/Spinner/Spinner';

export default {
  title: 'Molecules/StatusMessage',
  component: StatusMessage,
  args: { tone: 'neutral', children: 'Подій за вибраними умовами не знайдено' },
  argTypes: {
    tone: { control: 'inline-radio', options: ['neutral', 'danger'] },
    role: { control: 'inline-radio', options: [undefined, 'status', 'alert'] },
    icon: { control: false },
    action: { control: false },
    children: { control: 'text' },
  },
};

export const Empty = {};

export const Loading = {
  args: { role: 'status', icon: <Spinner size="sm" />, children: 'Завантаження даних USGS…' },
};

export const LoadError = {
  args: {
    tone: 'danger',
    role: 'alert',
    children: 'Не вдалося завантажити дані. Сервер USGS повернув помилку 503.',
    action: <Button onClick={fn()}>Спробувати ще раз</Button>,
  },
};

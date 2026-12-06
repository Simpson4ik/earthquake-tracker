import { CardHeader } from './CardHeader';
import { Card } from '../../atoms/Card/Card';
import { Tag } from '../../atoms/Tag/Tag';

export default {
  title: 'Molecules/CardHeader',
  component: CardHeader,
  args: { title: 'Графік подій', level: 3 },
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text', description: 'Рядок під заголовком (напр. лічильник)' },
    level: { control: 'inline-radio', options: [2, 3, 4] },
    children: { control: false, description: 'Слот праворуч' },
  },
  decorators: [(Story) => <Card>{Story()}</Card>],
};

export const TitleOnly = {};

export const WithTag = {
  args: { children: <Tag>Recharts</Tag> },
};

export const WithDescription = {
  args: { title: 'Останні сейсмічні події', description: 'Знайдено: 46 · показано 20' },
};

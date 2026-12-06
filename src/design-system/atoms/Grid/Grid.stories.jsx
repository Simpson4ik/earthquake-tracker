import { Grid } from './Grid';
import { Card } from '../Card/Card';
import { Text } from '../Text/Text';

const cards = [1, 2, 3, 4].map((n) => (
  <Card key={n}>
    <Text>Картка {n}</Text>
  </Card>
));

export default {
  title: 'Atoms/Grid',
  component: Grid,
  args: { min: 'card', gap: 4, children: cards },
  argTypes: {
    min: { control: 'inline-radio', options: ['card', 'panel'], description: 'Мінімальна ширина колонки' },
    gap: { control: 'inline-radio', options: [4, 6] },
    children: { control: false },
  },
};

export const CardColumns = {};

export const PanelColumns = {
  args: { min: 'panel', gap: 6 },
};

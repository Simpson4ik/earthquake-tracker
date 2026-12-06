import { List } from './List';
import { ListItem } from '../../molecules/ListItem/ListItem';
import { Text } from '../Text/Text';

const EVENTS = Array.from({ length: 12 }, (_, index) => ({ id: `event-${index + 1}`, number: index + 1 }));

const items = EVENTS.map(({ id, number }) => (
  <ListItem key={id} meta={`Елемент №${number}`}>
    <Text as="span" size="md">
      Подія {number}
    </Text>
  </ListItem>
));

export default {
  title: 'Atoms/List',
  component: List,
  args: { scrollable: false, children: items.slice(0, 4) },
  argTypes: {
    scrollable: { control: 'boolean', description: 'Обмежити висоту `--size-scroll-area` і прокручувати' },
    children: { control: false },
  },
};

export const Default = {};

export const Scrollable = {
  args: { scrollable: true, children: items },
};

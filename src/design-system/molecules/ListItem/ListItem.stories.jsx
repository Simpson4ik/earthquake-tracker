import { fn } from 'storybook/test';
import { ListItem } from './ListItem';
import { Badge } from '../../atoms/Badge/Badge';
import { IconButton } from '../../atoms/IconButton/IconButton';
import { List } from '../../atoms/List/List';
import { Text } from '../../atoms/Text/Text';
import { TextLink } from '../../atoms/TextLink/TextLink';

export default {
  title: 'Molecules/ListItem',
  component: ListItem,
  args: {
    leading: <Badge tone="warning">M 4.8</Badge>,
    meta: '06.12, 21:50',
    trailing: <IconButton icon="★" label="Прибрати з обраного" onClick={fn()} />,
    children: (
      <Text as="span" size="md">
        <TextLink href="#" variant="subtle">
          75 km SSE of Vilyuchinsk, Russia
        </TextLink>
      </Text>
    ),
  },
  argTypes: {
    leading: { control: false },
    trailing: { control: false },
    children: { control: false },
    meta: { control: 'text' },
  },
  decorators: [(Story) => <List>{Story()}</List>],
};

export const Full = {};

export const TextOnly = {
  args: { leading: null, trailing: null },
};

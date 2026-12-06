import { Card } from './Card';
import { Heading } from '../Heading/Heading';
import { Stack } from '../Stack/Stack';
import { Text } from '../Text/Text';

const content = (
  <Stack gap={2}>
    <Heading level={3} size="sm">
      Заголовок картки
    </Heading>
    <Text tone="muted" size="md">
      Картка — базова поверхня для віджетів дашборду.
    </Text>
  </Stack>
);

export default {
  title: 'Atoms/Card',
  component: Card,
  args: { tone: 'default', padding: 'md', children: content },
  argTypes: {
    tone: { control: 'inline-radio', options: ['default', 'danger'] },
    padding: { control: 'inline-radio', options: ['md', 'lg'] },
    as: { control: 'select', options: ['div', 'section', 'article', 'header', 'form', 'main'] },
    children: { control: false },
  },
};

export const Default = {};

/** Тон `danger` — для віджета в режимі тривоги. */
export const Danger = { args: { tone: 'danger' } };

export const LargePadding = { args: { padding: 'lg' } };

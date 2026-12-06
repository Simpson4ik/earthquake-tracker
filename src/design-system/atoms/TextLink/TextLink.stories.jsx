import { TextLink } from './TextLink';
import { Stack } from '../Stack/Stack';
import { Text } from '../Text/Text';

export default {
  title: 'Atoms/TextLink',
  component: TextLink,
  args: { children: 'Сторінка події на USGS', href: '#', variant: 'primary' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'subtle'] },
    iconStart: { control: 'text', description: 'Декоративна іконка перед текстом' },
    as: { control: false, description: 'Компонент посилання (напр. `Link` з React Router); типово `<a>`' },
    children: { control: 'text' },
  },
};

export const Playground = {};

export const Variants = {
  render: () => (
    <Stack gap={3}>
      <TextLink href="#" iconStart="←">
        Назад до списку
      </TextLink>
      <Text>
        <TextLink href="#" variant="subtle">
          75 km SSE of Vilyuchinsk, Russia
        </TextLink>
      </Text>
    </Stack>
  ),
};

export const WithIcon = {
  args: { iconStart: '←', children: 'Назад до списку' },
};

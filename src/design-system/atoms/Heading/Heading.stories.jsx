import { Heading } from './Heading';
import { Stack } from '../Stack/Stack';

const SIZES = ['sm', 'md', 'lg', 'xl'];

export default {
  title: 'Atoms/Heading',
  component: Heading,
  args: { children: 'Графік подій', level: 2, size: 'md' },
  argTypes: {
    level: { control: { type: 'inline-radio' }, options: [1, 2, 3, 4, 5, 6], description: 'Семантичний рівень (h1–h6)' },
    size: { control: 'inline-radio', options: SIZES, description: 'Візуальний розмір, незалежний від рівня' },
    children: { control: 'text' },
  },
};

export const Playground = {};

export const Scale = {
  render: () => (
    <Stack gap={4}>
      {SIZES.map((size) => (
        <Heading key={size} level={3} size={size}>
          Heading size=&quot;{size}&quot;
        </Heading>
      ))}
    </Stack>
  ),
};

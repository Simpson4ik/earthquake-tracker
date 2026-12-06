import { VisuallyHidden } from './VisuallyHidden';
import { Text } from '../Text/Text';

/**
 * Вміст `VisuallyHidden` не видно на екрані, але його зачитують екранні читачі.
 * Відкрийте вкладку Accessibility або інспектор, щоб побачити прихований текст.
 */
export default {
  title: 'Atoms/VisuallyHidden',
  component: VisuallyHidden,
  args: { children: 'Оновлення результатів…', 'aria-live': 'polite' },
  argTypes: {
    as: { control: 'inline-radio', options: ['span', 'p', 'div'] },
    children: { control: 'text' },
  },
  render: (args) => (
    <Text>
      Видимий текст.
      <VisuallyHidden {...args} />
    </Text>
  ),
};

export const Default = {};

import { withThemeByDataAttribute } from '@storybook/addon-themes';
import '../src/design-system/styles/global.css';
import './preview.css';

/** @type { import('@storybook/react-vite').Preview } */
const preview = {
  tags: ['autodocs'],
  decorators: [
    withThemeByDataAttribute({
      themes: { dark: 'dark', light: 'light' },
      defaultTheme: 'dark',
      attributeName: 'data-theme',
    }),
  ],
  argTypes: {
    className: { table: { disable: true } },
    ref: { table: { disable: true } },
  },
  parameters: {
    layout: 'padded',
    controls: { expanded: true, sort: 'requiredFirst' },
    a11y: { test: 'error' },
    options: {
      storySort: { order: ['Foundations', 'Atoms', 'Molecules', 'Organisms', 'Templates'] },
    },
  },
};

export default preview;

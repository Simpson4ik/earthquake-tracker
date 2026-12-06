import { fn } from 'storybook/test';
import { PageHeader } from './PageHeader';
import { Button } from '../../atoms/Button/Button';

export default {
  title: 'Organisms/PageHeader',
  component: PageHeader,
  args: {
    eyebrow: 'USGS Seismic Monitor',
    title: 'Earthquake Monitoring Dashboard',
    subtitle: 'Лабораторна робота №6: Дизайн-система',
    actions: (
      <Button size="sm" iconStart="☀" onClick={fn()}>
        Світла тема
      </Button>
    ),
  },
  argTypes: {
    eyebrow: { control: 'text' },
    title: { control: 'text' },
    subtitle: { control: 'text' },
    actions: { control: false, description: 'Слот дій праворуч від мітки' },
  },
};

export const Default = {};

export const TitleOnly = {
  args: { eyebrow: undefined, subtitle: undefined, actions: undefined },
};

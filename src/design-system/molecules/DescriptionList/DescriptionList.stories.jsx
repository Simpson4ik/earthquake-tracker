import { DescriptionList } from './DescriptionList';

export default {
  title: 'Molecules/DescriptionList',
  component: DescriptionList,
  args: {
    items: [
      { label: 'Широта', value: '9.892° пд. ш.' },
      { label: 'Довгота', value: '154.180° сх. д.' },
      { label: 'Глибина', value: '10.0 км' },
      { label: 'Кількість станцій', value: '78' },
    ],
  },
  argTypes: {
    items: { description: 'Масив `{ label, value }`; `label` — ключ рядка' },
  },
};

export const Default = {};

export const SingleRow = {
  args: { items: [{ label: 'Статус даних', value: 'Перевірено сейсмологом' }] },
};

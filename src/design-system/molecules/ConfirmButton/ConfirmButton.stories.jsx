import { expect, fn, userEvent, within } from 'storybook/test';
import { ConfirmButton } from './ConfirmButton';

export default {
  title: 'Molecules/ConfirmButton',
  component: ConfirmButton,
  args: {
    label: 'Очистити обране',
    confirmLabel: 'Так, видалити всі (3)',
    cancelLabel: 'Скасувати',
    size: 'md',
    onConfirm: fn(),
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    onConfirm: { description: 'Викликається лише після другого (підтверджувального) кліку' },
  },
};

export const Idle = {};

/** Після першого кліку зʼявляється кнопка підтвердження; підтвердження викликає `onConfirm`. */
export const ConfirmFlow = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: args.label }));
    await expect(canvas.getByRole('button', { name: args.cancelLabel })).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: args.confirmLabel }));
    await expect(args.onConfirm).toHaveBeenCalledOnce();
  },
};

/*
 * Перелік назв токенів для документації в Storybook. Значення живуть лише в tokens.css —
 * сторінка Tokens читає їх через var(), тож показує актуальні значення для обраної теми.
 */
export const COLOR_GROUPS = [
  {
    title: 'Поверхні',
    tokens: ['bg', 'surface', 'surface-sunken', 'control', 'control-hover', 'border', 'border-strong', 'overlay-hover'],
  },
  { title: 'Текст', tokens: ['text', 'text-soft', 'text-muted'] },
  {
    title: 'Акценти',
    tokens: ['primary', 'primary-hover', 'primary-soft', 'on-primary', 'secondary', 'secondary-soft', 'focus-ring'],
  },
  {
    title: 'Стани',
    tokens: [
      'success',
      'success-soft',
      'success-solid',
      'warning',
      'warning-soft',
      'danger',
      'danger-soft',
      'danger-solid',
      'danger-solid-hover',
      'danger-border',
      'danger-surface',
      'danger-inset',
      'on-danger',
    ],
  },
];

export const FONT_SIZES = ['2xs', 'xs', 'sm', 'md', 'base', 'lg', 'xl', '2xl', '3xl', '4xl'];

export const FONT_WEIGHTS = ['regular', 'medium', 'semibold', 'bold'];

export const SPACES = ['0-5', '1', '1-5', '2', '3', '4', '5', '6', '8', '12'];

export const RADII = ['sm', 'md', 'lg', 'full'];

export const SHADOWS = ['sm', 'md', 'glow-danger'];
